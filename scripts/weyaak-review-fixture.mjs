// Isolated loopback mock. No external access, no real subscribers or credentials.
import http from 'node:http';
const port=Number(process.env.WEYAAK_FIXTURE_PORT||3082);
http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1');
 if(!url.pathname.startsWith('/rest/v1/')){res.writeHead(404).end();return}
 if(req.method==='POST'&&url.pathname==='/rest/v1/rpc/search_published_providers'){
  let raw='';for await(const chunk of req)raw+=chunk;
  try{const args=JSON.parse(raw);const rows=Array.from({length:13},(_,i)=>({slug:'review-fixture-'+(i+1),name_ar:'مختص تجريبي '+(i+1),name_en:'Synthetic provider '+(i+1)}));
   res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify(rows.slice(args.p_offset,args.p_offset+args.p_limit)));return
  }catch{res.writeHead(400).end();return}
 }
 if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(403).end();return}
 res.writeHead(200,{'Content-Type':'application/json','Content-Range':'0-0/0'}).end('[]');
}).listen(port,'127.0.0.1',()=>console.log('Isolated review fixture listening on '+port));
