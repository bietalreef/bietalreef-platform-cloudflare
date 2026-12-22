// Test-only adapter contract. Not a shared production backing store.
export function dubaiDay(now) {
 return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dubai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(now));
}
export function createLocalQuota({limit=6,clock=Date.now}={}) {
 const buckets=new Map(),operations=new Map();
 function reserve(session,id,{usesModel=true}={}) {
  if(!usesModel)return {status:'free'};
  if(!session||!id)throw Error('SESSION_AND_ID_REQUIRED');
  const key=JSON.stringify([session,id]);
  if(operations.has(key))return {status:'duplicate',operation:operations.get(key).status};
  const day=dubaiDay(clock());const bucketKey=JSON.stringify([session,day]);
  const bucket=buckets.get(bucketKey)||{used:0};buckets.set(bucketKey,bucket);
  if(bucket.used>=limit)return {status:'limited'};
  bucket.used++;operations.set(key,{status:'reserved',bucket});return {status:'reserved'};
 }
 function settle(session,id,success) {
  const item=operations.get(JSON.stringify([session,id]));
  if(!item||item.status!=='reserved')return false;
  item.status=success?'succeeded':'failed';
  if(!success)item.bucket.used--;
  return true;
 }
 return {reserve,settle};
}
