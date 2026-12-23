// Temporary, isolated preview. No OpenAI API, secrets, database bindings or write tools.
import {handlePublicMcp} from '../lib/weyaakPublicMcp.mjs';
import {searchPublishedPage} from '../lib/weyaakPublicPageSearch.mjs';
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Weyaak-Environment':'test'};
const plain=(status,extra={})=>new Response(null,{status,headers:{...headers,...extra}});
const origins=new Set(['https://chatgpt.com','https://platform.openai.com','https://bietalreef.ae']);
export default {async fetch(req,env={}){
 const url=new URL(req.url);
 if(url.pathname==='/health'&&req.method==='GET')return Response.json({status:'ok',environment:'test',readOnly:true,openaiApi:false},{headers});
 if(url.pathname!=='/mcp')return plain(404);
 const origin=req.headers.get('Origin');if(origin&&!origins.has(origin))return plain(403);
 if(req.method!=='POST')return plain(405,{Allow:'POST'});
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers.get('Content-Type')||''))return plain(415);
 const accept=req.headers.get('Accept')||'*/*';if(!accept.includes('application/json')&&!accept.includes('*/*')&&!accept.includes('application/*'))return plain(406);
 if(Number(req.headers.get('Content-Length')||0)>32768)return plain(413);
 let body;try{const raw=await req.text();if(raw.length>32768)return plain(413);body=JSON.parse(raw)}catch{return Response.json({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}},{status:400,headers})}
 // Service binding invokes only the existing public page path; no direct access to its bindings.
 const sourceFetch=env.PUBLIC_SITE?((url,options)=>env.PUBLIC_SITE.fetch(new Request(url,options))):fetch;
 let sourceDiagnostic;const result=await handlePublicMcp(body,async args=>{try{return await searchPublishedPage(args,sourceFetch)}catch(e){sourceDiagnostic=/^SOURCE_[A-Z0-9_]+$/.test(e?.message)?e.message:'SOURCE_UNAVAILABLE';throw e}});
 return result===null?plain(202):Response.json(result,{headers:{...headers,...(sourceDiagnostic?{'X-Weyaak-Test-Source':sourceDiagnostic}:{})}});
}};
