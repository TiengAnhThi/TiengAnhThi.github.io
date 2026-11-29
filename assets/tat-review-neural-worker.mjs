/* AI speech for TAT. Library: @diffusionstudio/vits-web (MIT).
 * Model: vi_VN-vais1000-medium, trained on VAIS-1000 (CC BY 4.0).
 * See HUONG_DAN_NGHE_GIAI_THICH_AI.txt for sources and attribution.
 * This worker does not send the text to a synthesis API. */
const LIBRARY='https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/+esm';
const VOICE='vi_VN-vais1000-medium';
self.onmessage=async ({data})=>{
 try{
  const text=String(data?.text||'').trim();if(!text)throw Error('empty text');
  self.postMessage({kind:'progress',stage:'model'});
  const tts=await import(LIBRARY);
  if(typeof tts.predict!=='function')throw Error('invalid library');
  const wav=await tts.predict({text,voiceId:VOICE},p=>{
   if(p&&Number(p.total)>0&&Number(p.loaded)<Number(p.total))self.postMessage({kind:'progress',stage:'model',percent:100*Number(p.loaded)/Number(p.total)});
   else self.postMessage({kind:'progress',stage:'synthesis'});
  });
  const bytes=await wav.arrayBuffer();if(bytes.byteLength<=44)throw Error('empty audio');
  self.postMessage({kind:'audio',bytes},[bytes]);
 }catch(e){self.postMessage({kind:'error',message:String(e?.message||e).slice(0,180)});}
};
