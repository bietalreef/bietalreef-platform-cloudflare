import {isChatMedia} from '../../lib/weyaakMedia.mjs';
export const config={api:{bodyParser:{sizeLimit:'2300kb'}}};
export default async function handler(req, res) {
  if(req.method==='POST'&&req.body?.media!=null && req.body?.mode!=='submit_intake'){
    res.setHeader('Cache-Control','no-store');
    if(!isChatMedia(req.body.media))return res.status(400).json({error_code:'INVALID_ATTACHMENT'});
    delete req.body.media;
    if(!String(req.body.message||'').trim())return res.status(200).json({mediaReceived:true,analyzed:false});
    req.weyaakMediaReceived=true;
  }
  if (!process.env.WEYAAK_REASONING_EFFORT) {
    process.env.WEYAAK_REASONING_EFFORT = 'minimal';
  }

  const { default: weyaakAgentHandler } = await import('../../lib/weyaakAgentHandlerV5');
  return weyaakAgentHandler(req, res);
}
