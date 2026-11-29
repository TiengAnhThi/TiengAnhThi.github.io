/* TAT: lời giải ngắn + đọc tiếng Việt, chỉ dùng trong màn hình kết quả.
   Không thay đổi câu hỏi, đáp án, điểm hay quyền tài khoản. */
(function(root){
'use strict';
const clean=v=>String(v??'').replace(/\s+/g,' ').trim();
const quote=v=>'“'+clean(v)+'”';
const end=v=>/[.!?…]$/.test(v)?v:v+'.';
const generic=t=>!t||/^(đọc kỹ đề|đọc kỹ câu hỏi\/câu trả lời|dựa vào nghĩa của câu|dựa vào nghĩa và ngữ pháp|chú ý chủ ngữ, động từ|chú ý is\/are|sắp xếp các thẻ theo đúng|đối chiếu phát biểu với thông tin trong đoạn văn|đối chiếu hình minh họa và dữ kiện của câu|sắp xếp các thẻ để tạo)/i.test(t);
function key(q){return clean(Number.isInteger(q.answer)&&Array.isArray(q.options)?(q.optionNames?.[q.answer]||q.options[q.answer]):q.answer);}
function sentenceRule(s){
 if(/^there (?:is|are)\b/i.test(s)){
  if(/^there is (?:a|an|one)\b/i.test(s))return 'Dùng There is với một người hoặc vật.';
  if(/^there are (?:two|three|four|five|six|seven|eight|nine|ten|\d+)\b/i.test(s))return 'Dùng There are với danh từ số nhiều.';
 }
 if(/\b(?:does|did) (?:not |he |she |it |\w+ )/i.test(s)&&/\?$/.test(s))return 'Trong câu hỏi với does hoặc did, động từ chính dùng dạng nguyên mẫu.';
 if(/\b(?:am|is|are)\s+\w+ing\b/i.test(s))return 'Dùng am, is hoặc are cùng động từ thêm đuôi ing để diễn tả hành động đang diễn ra.';
 if(/\b(?:more \w+|\w+er) than\b/i.test(s))return 'Dùng dạng so sánh hơn của tính từ trước than.';
 if(/^how many\b/i.test(s))return 'How many dùng để hỏi số lượng của danh từ đếm được.';
 if(/^how old\b/i.test(s))return 'How old dùng để hỏi tuổi.';
 if(/^where\b/i.test(s))return 'Where dùng để hỏi nơi chốn.';
 if(/^when\b/i.test(s))return 'When dùng để hỏi thời gian.';
 if(/^what time\b/i.test(s))return 'What time dùng để hỏi giờ.';
 if(/^how often\b/i.test(s))return 'How often dùng để hỏi mức độ thường xuyên.';
 if(/^how much\b/i.test(s))return 'How much dùng để hỏi giá tiền hoặc lượng của danh từ không đếm được.';
 if(/^what colou?r\b/i.test(s))return 'What colour dùng để hỏi màu sắc.';
 if(/^can\b/i.test(s)&&/\?$/.test(s))return 'Câu hỏi với can đặt can trước chủ ngữ và động từ nguyên mẫu.';
 if(/^(?:is|are|am)\b/i.test(s)&&/\?$/.test(s))return 'Trong câu hỏi này, đưa động từ to be lên trước chủ ngữ.';
 if(/^(?:do|does|did)\b/i.test(s)&&/\?$/.test(s))return 'Đặt trợ động từ ở đầu câu hỏi, sau đó là chủ ngữ và động từ nguyên mẫu.';
 if(/^i have\b/i.test(s))return 'I have nghĩa là tôi có. Sau have là người hoặc vật được nói đến.';
 if(/^this is\b/i.test(s))return 'This is dùng để giới thiệu một người hoặc vật ở gần.';
 if(/^these are\b/i.test(s))return 'These are dùng để giới thiệu nhiều người hoặc vật ở gần.';
 if(/^my name is\b/i.test(s))return 'My name is dùng để giới thiệu tên của mình.';
 if(/^i am\b/i.test(s))return 'Chủ ngữ I đi với am.';
 return '';
}
function prepRule(p,a){
 const v=a.toLowerCase();
 if(v==='in'&&/\b(?:live|lives|living|lived)\s+_{2,}\s+(?:a |the )?(?:small |large |big )?(?:village|city|town|country)\b/i.test(p))return 'Dùng in khi nói về nơi sinh sống như làng, thành phố hoặc quốc gia. Live in a small village nghĩa là sống trong một ngôi làng nhỏ.';
 if(v==='in'&&/\b(?:work|works|working)\s+_{2,}\s+a hospital\b/i.test(p))return 'Dùng in để nói làm việc trong một bệnh viện: work in a hospital.';
 if(v==='to'&&/\b(?:talk|talks|talking|talked)\s+_{2,}/i.test(p))return 'Talk to someone nghĩa là nói chuyện với ai đó. Vì vậy chọn to.';
 if(v==='to'&&/\blisten(?:s|ing|ed)?\s+_{2,}/i.test(p))return 'Listen to nghĩa là nghe. Sau listen dùng to trước đối tượng được nghe.';
 if(v==='in'&&/_{2,}\s+(?:the morning|the afternoon|the evening|January|February|March|April|May|June|July|August|September|October|November|December)\b/i.test(p))return 'Dùng in trước tháng hoặc buổi sáng, buổi chiều, buổi tối.';
 if(v==='on'&&/_{2,}\s+(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)s?\b/i.test(p))return 'Dùng on trước tên ngày trong tuần.';
 if(v==='at'&&/_{2,}\s+\d{1,2}(?::\d{2}|\s*(?:a\.m\.|p\.m\.|o’clock|o'clock))/i.test(p))return 'Dùng at trước giờ cụ thể.';
 if(v==='on'&&/_{2,}\s+the wall\b/i.test(p))return 'On the wall nghĩa là trên bề mặt bức tường.';
 if(v==='for'&&/\blate\s+_{2,}/i.test(p))return 'Late for nghĩa là đến muộn một hoạt động hoặc sự kiện.';
 return '';
}
function evidence(q,a){
 const source=clean(q.speech||q.passage);if(!source)return '';
 const parts=source.match(/[^.!?]+[.!?]?/g)||[source];
 const words=s=>new Set((s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(x=>x.length>2&&!['the','and','was','were','does','did','are','has','have','with','that','this','what','where','when','true','false'].includes(x)));
 const target=words(clean(q.prompt)+' '+a);
 let best='',score=0;
 for(const part of parts){const w=words(part);let n=[...target].filter(x=>w.has(x)).length;if(n>score){score=n;best=clean(part);}}
 return best;
}
function concise(q,fallback=''){
 q=q||{};const a=key(q),p=clean(q.prompt),t=clean(q.explain),type=q.type||'';
 const correct=a?`Đáp án là ${quote(a)}.`:'';
 const prep=prepRule(p,a);if(prep)return prep;
 if(type==='order'){
  let rule=sentenceRule(a);
  if(!rule&&/\b(?:always|usually|often|sometimes|never)\b/i.test(a)&&!a.endsWith('?'))rule='Chú ý vị trí trạng từ chỉ tần suất trong câu.';
  if(!rule&&/\?$/.test(a))rule='Đặt các cụm từ theo trật tự của câu hỏi, giữ nguyên các cụm có nghĩa.';
  if(!rule)rule='Giữ các cụm từ có nghĩa đi cùng nhau và sắp xếp theo câu hoàn chỉnh.';
  return `Câu đúng: ${end(a)} ${rule}`;
 }
 // Các mẫu lời giải tiếng Anh ngắn có sẵn trong ngân hàng.
 const translations=[
  [/^capable of\s*\+\s*v-ing/i,'Capable of nghĩa là có khả năng làm gì. Sau of dùng động từ thêm đuôi ing.'],
  [/^enjoy\s*\+\s*v-ing/i,'Enjoy nghĩa là thích. Sau enjoy dùng động từ thêm đuôi ing.'],
  [/^mind\s*\+\s*v-ing/i,'Sau mind dùng động từ thêm đuôi ing.'],
  [/^suggest\s*\+\s*v-ing/i,'Suggest nghĩa là đề nghị. Trong cấu trúc này, sau suggest dùng động từ thêm đuôi ing.'],
  [/^aim\s*\+\s*to-infinitive/i,'Aim to nghĩa là đặt mục tiêu làm gì. Sau to dùng động từ nguyên mẫu.'],
  [/^not only\s*\.\.\.\s*but also/i,'Not only ... but also ... nghĩa là không những ... mà còn ...'],
  [/^yes, it is\.?$/i,'Câu hỏi với Is this hoặc Is that được trả lời khẳng định bằng Yes, it is.'],
  [/^do you have\b.*yes, i do/i,'Câu hỏi Do you have nghĩa là bạn có không. Trả lời khẳng định bằng Yes, I do.'],
  [/^is this\b/i,'Is this dùng để hỏi đây có phải là một người hoặc vật nào đó không.']
 ];
 for(const [re,vi] of translations)if(re.test(t))return vi;
 if(/^\d+\s*\+\s*\d+\s*=\s*\d+\.?$/.test(t))return 'Cộng hai số theo đề bài: '+end(t.replace('+',' cộng ').replace('=',' bằng ').replace(/\s+/g,' '));
 // Ưu tiên lời giải cụ thể đã có, kể cả các cụm từ tiếng Anh ngắn.
 if(!generic(t))return end(t);
 if(['reading','reading_tf','listen','listen_choice','listen_tf','listen_pair','listen_not'].includes(type)){
  const e=evidence(q,a);const tf=/^(true|false)$/i.test(a);
  const label=tf?(a.toLowerCase()==='true'?'Nhận định đúng.':'Nhận định sai.'):correct;
  if(e)return `${label} Chi tiết để đối chiếu trong ${q.speech?'lời nghe':'đoạn văn'}: ${quote(e)}.`;
  return `${label} ${q.speech||q.passage?'Đối chiếu với nội dung được cung cấp.':'Chưa có đủ dữ kiện dạng chữ để giải thích cụ thể hơn.'}`;
 }
 if(type==='dialogue_choice'||type==='reply_choice'){
  const question=[p,a].map(x=>x.match(/\b(?:how many|how old|how often|what time|what colou?r|where|when|who|why|what)\b[^?]*\?/i)?.[0]).find(Boolean);
  const rule=question&&sentenceRule(question);if(rule)return `${rule} ${correct}`;
 }
 if(type==='incorrect_sentence'&&q.correction){const r=sentenceRule(q.correction);return `Câu cần sửa là ${quote(a)}. Sửa thành ${quote(q.correction)}. ${r}`.trim();}
 if(type==='sentence_choice'){const r=sentenceRule(a);if(r)return `${r} Câu đúng: ${end(a)}`;}
 if(type==='incorrect_sentence'){
  const r=a.match(/^There (is|are) (a|an|one|two|three|four|five|six|seven|eight|nine|ten)\b/i);
  if(r){const plural=!/^(a|an|one)$/i.test(r[2]);if((r[1].toLowerCase()==='is')===plural)return `Câu sai ở ${r[1]}. Dùng ${plural?'are với danh từ số nhiều':'is với một người hoặc vật'}. Sửa thành ${quote(a.replace(/^There (is|are)/i,'There '+(plural?'are':'is')))}.`;}
 }
 if(type==='picture'||type==='picture4'||type==='command_picture')return `Hình hoặc yêu cầu trong đề tương ứng với ${quote(a)}.`;
 if(typeof q.answer==='string'&&q.before!==undefined&&q.after!==undefined){return `Điền ${quote(a)}. ${q.word?'Từ hoàn chỉnh là '+quote(q.word)+'.':'Câu hoàn chỉnh: '+end(q.before+a+q.after)}`;}
 if(typeof q.answer==='string'&&/_{2,}/.test(p))return `Điền ${quote(a)}. Câu hoàn chỉnh: ${end(p.replace(/_{2,}/,a))}`;
 const f=clean(fallback);if(!generic(f)&&f!==t)return end(f);
 return `${correct} Lời giải chi tiết cho câu này chưa có đủ dữ kiện để nêu quy tắc cụ thể.`.trim();
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function html(q,fallback,format){const t=concise(q,fallback);return `<div class="tat-review-voice"><p><b>Giải thích:</b> <span class="tat-review-voice-text">${format?format(t):esc(t)}</span></p><div class="tat-review-voice-controls"><button type="button" class="tat-review-voice-button" data-tat-explanation="${esc(t)}" aria-pressed="false">🔊 Nghe giải thích</button><span class="tat-review-voice-status" role="status" aria-live="polite"></span></div></div>`;}
/* TAT: Google Cloud (nếu đã bật), giọng Việt tự nhiên có sẵn, AI Piper chạy
   ngay trong trình duyệt, rồi giọng hệ thống tiếng Việt. Không ghép âm từng chữ. */
const scriptURL=typeof document!=='undefined'&&document.currentScript?.src;
const workerURL=scriptURL?new URL('tat-review-neural-worker.mjs?v=20261129-voice2',scriptURL).href:null;
let session=null,utterance=null,source=null,context=null,timer=0;
const audioCache=new Map();
function status(button,message){const el=button?.parentElement?.querySelector('.tat-review-voice-status');if(el)el.textContent=message;}
function reset(button,message=''){if(!button)return;button.textContent='🔊 Nghe giải thích';button.setAttribute('aria-pressed','false');status(button,message);}
function speechText(t){return clean(t).normalize('NFC').replace(/(^|[\s“(])\/[^/\s<>]{1,20}\/(?=$|[\s.,;:!?“”)]|$)/g,'$1 (xem phiên âm trên màn hình) ').replace(/\s*\+\s*/g,' kết hợp với ').replace(/→/g,' thành ');}
function vietnameseVoices(){try{return (root.speechSynthesis?.getVoices()||[]).filter(v=>/^vi(?:[-_]|$)/i.test(v.lang||'')&&!/espeak|festival|flite|mbrola|robot/i.test((v.name||'')+' '+(v.voiceURI||''))).sort((a,b)=>score(b)-score(a));}catch(e){return [];}}
function quality(v){return /google|natural|neural|enhanced|premium|siri/i.test((v.name||'')+' '+(v.voiceURI||''));}
function score(v){const n=(v.name||'')+' '+(v.voiceURI||'');return (/natural|neural|siri/i.test(n)?100:/google/i.test(n)?80:quality(v)?60:0)+(/^vi[-_]vn$/i.test(v.lang)?10:0)+(v.localService?1:0);}
function clearPlayback(){clearTimeout(timer);timer=0;if(utterance){const u=utterance;utterance=null;u.onstart=u.onend=u.onerror=null;try{root.speechSynthesis?.cancel();}catch(e){}}if(source){const b=source;source=null;b.onended=null;try{b.stop();}catch(e){}try{b.disconnect();}catch(e){}}}
function stop(message=''){if(!session)return;const s=session;session=null;s.step++;s.abort.abort();clearPlayback();reset(s.button,message);}
function current(s,step){return session===s&&s.step===step;}
function finish(s,message){if(session===s)stop(message);}
function watch(s,step,ms,fn){clearTimeout(timer);timer=setTimeout(()=>{if(current(s,step))fn();},ms);}
function getContext(){const AC=root.AudioContext||root.webkitAudioContext;if(!AC)throw Error('audio unsupported');if(!context||context.state==='closed')context=new AC();return context;}
function limit(p,ms){let id;return Promise.race([p,new Promise((_,reject)=>{id=setTimeout(()=>reject(Error('timeout')),ms);})]).finally(()=>clearTimeout(id));}
function cloudEndpoint(){try{const u=new URL(root.TATGoogleTTSConfig?.endpoint||'');return u.protocol==='https:'?u.href:null;}catch(e){return null;}}
function noVoice(s){finish(s,'Chưa phát được giọng tiếng Việt. '+(s.aiError||s.cloudError||'')+' Hãy kiểm tra Internet và thử lại, hoặc bật giọng tiếng Việt trong hệ điều hành.');}
function tryNative(s,wait=true){if(session!==s)return;clearPlayback();const v=vietnameseVoices().find(v=>!s.tried.has(v.voiceURI||v.name)&&(s.aiTried||quality(v)));if(v&&typeof root.SpeechSynthesisUtterance==='function'){playNative(s,v);return;}if(wait&&!s.aiTried){const step=++s.step;status(s.button,'Đang tìm giọng tiếng Việt…');watch(s,step,850,()=>tryNative(s,false));return;}if(!s.aiTried){void playNeural(s);return;}noVoice(s);}
function playNative(s,v){if(session!==s)return;const step=++s.step;s.tried.add(v.voiceURI||v.name);const label=(/google/i.test(v.name)?'Google trên trình duyệt':quality(v)?'giọng tự nhiên trên trình duyệt':'giọng tiếng Việt hệ thống')+' — '+v.name;let started=false;const fail=()=>{if(!current(s,step))return;s.step++;clearPlayback();tryNative(s,false);};try{const synth=root.speechSynthesis;const u=new root.SpeechSynthesisUtterance(s.text);utterance=u;u.voice=v;u.lang='vi-VN';u.rate=.95;u.pitch=1;u.volume=1;status(s.button,'Đang kết nối '+label+'…');u.onstart=()=>{if(!current(s,step))return;started=true;status(s.button,'Đang đọc: '+label+'…');watch(s,step,Math.max(25000,s.text.length*180+15000),fail);};u.onend=()=>{if(!current(s,step))return;if(!started){fail();return;}utterance=null;finish(s,'Đã đọc xong ('+label+').');};u.onerror=fail;watch(s,step,6000,fail);synth.speak(u);if(synth.paused)synth.resume();}catch(e){fail();}}
async function readyContext(s){const ctx=getContext();await limit(s.ready,4000);if(ctx.state!=='running')await limit(ctx.resume(),4000);if(ctx.state!=='running')throw Error('audio suspended');return ctx;}
function playBuffer(s,step,ctx,b,label){if(!current(s,step))return;const node=ctx.createBufferSource();node.buffer=b;node.connect(ctx.destination);source=node;node.onended=()=>{if(!current(s,step)||source!==node)return;source=null;try{node.disconnect();}catch(e){}finish(s,'Đã đọc xong ('+label+').');};node.start();status(s.button,'Đang đọc: '+label+'…');watch(s,step,Math.max(12000,b.duration*1000+10000),()=>{if(!current(s,step))return;s.step++;clearPlayback();if(s.aiTried){s.aiError='Phát âm thanh quá thời gian.';tryNative(s,false);}else{ s.cloudError='Phát âm thanh quá thời gian.';tryNative(s);}});}
function cloudFail(s,step,message){if(!current(s,step))return;s.cloudError=message;s.step++;clearPlayback();tryNative(s);}
function cachePut(k,v){audioCache.set(k,v);while(audioCache.size>12)audioCache.delete(audioCache.keys().next().value);}
async function playCloud(s,ep){const step=++s.step;status(s.button,'Đang tải giọng AI Google tiếng Việt…');try{const ctx=await readyContext(s);if(!current(s,step))return;const {getAuth}=await limit(import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js'),7000);if(!current(s,step))return;const auth=getAuth();if(auth.authStateReady)await limit(auth.authStateReady(),7000);if(!current(s,step))return;const user=auth.currentUser;if(!user)throw Error('SIGN_IN');const key=JSON.stringify([ep,user.uid,s.text]);const old=audioCache.get(key);if(old){audioCache.delete(key);cachePut(key,old);playBuffer(s,step,ctx,old.buffer,old.label);return;}const token=await limit(user.getIdToken(),7000);if(!current(s,step))return;const requestAbort=new AbortController();const abort=()=>requestAbort.abort();s.abort.signal.addEventListener('abort',abort,{once:true});const timeout=setTimeout(abort,26000);let bytes,label;try{const r=await fetch(ep,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({text:s.text}),signal:requestAbort.signal});if(!r.ok)throw Error('HTTP '+r.status);if(!/^audio\/mpeg\b/i.test(r.headers.get('content-type')||''))throw Error('not audio');const voice=r.headers.get('X-TAT-Voice')||'';if(!/^vi-VN-(?:Neural2-[AD]|Chirp3-HD-[A-Za-z]+)$/.test(voice))throw Error('WRONG_VOICE');label='Google AI '+voice;bytes=await r.arrayBuffer();}finally{clearTimeout(timeout);s.abort.signal.removeEventListener('abort',abort);}if(!current(s,step))return;const b=await limit(ctx.decodeAudioData(bytes),10000);if(!current(s,step))return;cachePut(key,{buffer:b,label});playBuffer(s,step,ctx,b,label);}catch(e){const messages={'SIGN_IN':'Cần đăng nhập TAT.','HTTP 401':'Phiên đăng nhập không hợp lệ.','HTTP 403':'Backend chưa cho phép tên miền này.','HTTP 429':'Đã đạt hạn mức đọc hôm nay.','WRONG_VOICE':'Backend đang dùng phiên bản cũ hoặc không xác nhận giọng AI; cần cập nhật backend.'};cloudFail(s,step,messages[e.message]||'Kiểm tra mạng hoặc cấu hình dịch vụ.');}}
// Worker cùng tên miền; chỉ tải thư viện và trọng số mô hình, không gửi lời giải đi.
// Việc tổng hợp và giải mã âm thanh được thực hiện trên thiết bị.
function neuralBytes(s,step){return new Promise((resolve,reject)=>{
 let worker,timeout,settled=false;
 const finishJob=(error,bytes)=>{if(settled)return;settled=true;clearTimeout(timeout);s.abort.signal.removeEventListener('abort',cancel);if(worker)worker.terminate();error?reject(error):resolve(bytes);};
 const cancel=()=>finishJob(Error('ABORTED'));
 if(s.abort.signal.aborted){cancel();return;}
 try{worker=new Worker(workerURL,{type:'module',name:'tat-review-neural'});}catch(e){finishJob(e);return;}
 s.abort.signal.addEventListener('abort',cancel,{once:true});
 timeout=setTimeout(()=>finishJob(Error('AI_TIMEOUT')),300000);
 worker.onerror=()=>finishJob(Error('AI_LOAD'));
 worker.onmessageerror=()=>finishJob(Error('AI_LOAD'));
 worker.onmessage=e=>{if(!current(s,step)){cancel();return;}const m=e.data||{};
  if(m.kind==='progress'){const pct=Number.isFinite(m.percent)?' '+Math.max(0,Math.min(100,Math.round(m.percent)))+'%':'';status(s.button,m.stage==='model'?'Đang tải giọng AI (lần đầu, khoảng 63 MB)'+pct+'…':'Đang tạo giọng đọc tiếng Việt…');}
  else if(m.kind==='audio'&&m.bytes instanceof ArrayBuffer&&m.bytes.byteLength>44){finishJob(null,m.bytes);}
  else if(m.kind==='error')finishJob(Error('AI_LOAD'));
 };
 worker.postMessage({text:s.text});
});}
async function playNeural(s){if(session!==s)return;s.aiTried=true;const step=++s.step;const label='AI tiếng Việt Piper';const key=JSON.stringify(['piper-vais1000',s.text]);
 try{if(!workerURL||typeof Worker!=='function'||!root.isSecureContext)throw Error('AI_UNSUPPORTED');
  status(s.button,'Đang chuẩn bị giọng AI tiếng Việt (lần đầu cần tải mô hình)…');
  const ctx=await readyContext(s);if(!current(s,step))return;
  const old=audioCache.get(key);if(old){audioCache.delete(key);cachePut(key,old);playBuffer(s,step,ctx,old.buffer,label);return;}
  const bytes=await neuralBytes(s,step);if(!current(s,step))return;
  const b=await limit(ctx.decodeAudioData(bytes),12000);if(!current(s,step))return;
  if(!b.duration)throw Error('AI_LOAD');
  if(ctx.state!=='running')await limit(ctx.resume(),4000);if(!current(s,step))return;if(ctx.state!=='running')throw Error('AI_UNSUPPORTED');
  cachePut(key,{buffer:b,label});playBuffer(s,step,ctx,b,label);
 }catch(e){if(!current(s,step))return;s.aiError=e.message==='AI_TIMEOUT'?'Tải hoặc tạo giọng AI quá thời gian.':e.message==='AI_UNSUPPORTED'?'Thiết bị không hỗ trợ bộ đọc AI.':'Không tải hoặc tạo được giọng AI.';s.step++;clearPlayback();tryNative(s,false);}
}
function speak(button){if(session?.button===button){stop('Đã dừng.');return;}stop();const text=speechText(button.dataset.tatExplanation);if(!text)return;if(typeof root.tatStopWordSpeech==='function')root.tatStopWordSpeech();if(typeof root.tatStopRestoredAudio==='function')root.tatStopRestoredAudio();const ep=cloudEndpoint();let ready=Promise.resolve();try{ready=getContext().resume().catch(()=>{});}catch(e){}const s={button,text,step:0,abort:new AbortController(),ready,tried:new Set(),cloudError:'',aiError:'',aiTried:false};session=s;button.textContent='⏹ Dừng đọc';button.setAttribute('aria-pressed','true');if(ep)void playCloud(s,ep);else tryNative(s);}
root.TATReviewVoice=Object.freeze({concise,html,stop});
if(typeof document!=='undefined'){
 document.addEventListener('click',e=>{const b=e.target.closest?.('.tat-review-voice-button');if(!b)return;e.preventDefault();speak(b);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.addEventListener('pagehide',()=>stop());
 const init=()=>{const panel=document.getElementById('result');if(panel&&typeof MutationObserver!=='undefined')new MutationObserver(()=>{const active=session?.button;if(active&&(!active.isConnected||panel.classList.contains('hidden')||active.closest('.hidden')))stop();}).observe(panel,{attributes:true,attributeFilter:['class'],childList:true,subtree:true});};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
}
})(typeof window!=='undefined'?window:globalThis);
