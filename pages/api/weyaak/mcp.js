import {handlePublicMcp} from '../../../lib/weyaakPublicMcp.mjs';
export const config={api:{bodyParser:{sizeLimit:'32kb'}}};
const allowedOrigins=new Set(['https://chatgpt.com','https://bietalreef.ae','https://www.bietalreef.ae']);
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 // Explicit server-side opt-in only. Do not activate production by deploying source.
 if(process.env.WEYAAK_PUBLIC_MCP_ENABLED!=='true')return void res.status(404).end();
 if(req.headers.origin&&!allowedOrigins.has(req.headers.origin))return void res.status(403).end();
 if(req.method!=='POST'){res.setHeader('Allow','POST');return void res.status(405).end();}
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||''))return void res.status(415).end();
 const accept=req.headers.accept||'*/*';
 if(!accept.includes('*/*')&&!accept.includes('application/json')&&!accept.includes('application/*'))return void res.status(406).end();
 const result=await handlePublicMcp(req.body);
 if(result===null)return void res.status(202).end();
 return void res.status(200).json(result);
}
