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
let active=null,utterance=null,serial=0,nativeTimer=0,source=null,context=null;
const scriptUrl=typeof document!=='undefined'&&document.currentScript?.src;
const audioBase=scriptUrl?new URL('tat-review-audio-vi/',scriptUrl):null;
let indexPromise=null;
const packCache=new Map();
function status(button,message){const el=button?.parentElement?.querySelector('.tat-review-voice-status');if(el)el.textContent=message;}
function reset(button,message=''){if(!button)return;button.textContent='🔊 Nghe giải thích';button.setAttribute('aria-pressed','false');status(button,message);}
function clearNative(){clearTimeout(nativeTimer);nativeTimer=0;if(utterance){utterance.onend=null;utterance.onerror=null;utterance.onstart=null;utterance=null;try{root.speechSynthesis?.cancel();}catch(e){}}}
function clearSource(){if(source){source.onended=null;try{source.stop();}catch(e){}try{source.disconnect();}catch(e){}source=null;}}
function stop(message=''){if(!active)return;const b=active;active=null;serial++;clearNative();clearSource();reset(b,message);}
function finish(token,message){if(token!==serial||!active)return;const b=active;active=null;serial++;clearNative();clearSource();reset(b,message);}
function speechText(t){return clean(t).replace(/(^|[\s“(])\/[^/\s<>]{1,20}\/(?=$|[\s.,;:!?“”)]|$)/g,'$1 (xem phiên âm trên màn hình) ').replace(/\s*\+\s*/g,' kết hợp với ').replace(/→/g,' thành ');}
function getContext(){const AC=root.AudioContext||root.webkitAudioContext;if(!AC)throw Error('audio unsupported');if(!context||context.state==='closed')context=new AC();return context;}
function getIndex(){if(!audioBase)return Promise.reject(Error('missing asset path'));if(!indexPromise)indexPromise=fetch(new URL('index.json?v=20261129-vi3',audioBase)).then(r=>{if(!r.ok)throw Error('audio index '+r.status);return r.json();}).then(d=>{if(d.language!=='vi-VN'||!d.clips||!d.full||!d.sampleRate)throw Error('invalid index');return d;}).catch(e=>{indexPromise=null;throw e;});return indexPromise;}
function getPack(id,ctx){if(packCache.has(id)){const p=packCache.get(id);packCache.delete(id);packCache.set(id,p);return p;}
 const p=fetch(new URL(String(id).padStart(4,'0')+'.mp3?v=20261129-vi3',audioBase)).then(r=>{if(!r.ok)throw Error('audio file '+r.status);return r.arrayBuffer();}).then(b=>ctx.decodeAudioData(b)).catch(e=>{if(packCache.get(id)===p)packCache.delete(id);throw e;});
 packCache.set(id,p);while(packCache.size>4)packCache.delete(packCache.keys().next().value);return p;
}
function tokenize(text){return text.normalize('NFC').toLowerCase().match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*|[.!?;,:…]/gu)||[];}
function plan(text,clips,full){const normalized=text.normalize('NFC').toLowerCase();if(Object.prototype.hasOwnProperty.call(full,normalized))return [{clip:full[normalized]}];const tokens=tokenize(text),out=[];const punct=/^[.!?;,:…]$/;const own=k=>Object.prototype.hasOwnProperty.call(clips,k);let i=0;
 while(i<tokens.length){if(punct.test(tokens[i])){out.push({pause:/[.!?…]/.test(tokens[i])?.23:.12});i++;continue;}
  let end=i;while(end<tokens.length&&!punct.test(tokens[end])&&end-i<48)end++;
  let match=null;for(let j=end;j>i;j--){const k=tokens.slice(i,j).join(' ');if(own(k)){match=clips[k];i=j;break;}}
  if(match){out.push({clip:match});continue;}
  // Từ mới được đánh vần bằng các âm tiếng Việt tích hợp, không dùng giọng tiếng Anh.
  for(const c of tokens[i]){if(own(c))out.push({clip:clips[c]});else if(/[\p{L}\p{N}]/u.test(c))throw Error('unknown character');}i++;
 }
 return out;
}
async function fallback(button,text,token,ready){
 if(token!==serial||active!==button)return;clearNative();status(button,'Đang tải giọng tiếng Việt của TAT…');
 try{
  const ctx=getContext();await ready;if(token!==serial)return;
  if(ctx.state!=='running')await ctx.resume();
  const d=await getIndex();if(token!==serial)return;
  const sequence=plan(text,d.clips,d.full);if(!sequence.some(x=>x.clip))throw Error('empty speech');
  const groups=new Map();for(const x of sequence){if(!x.clip)continue;const id=x.clip[0];if(!groups.has(id))groups.set(id,[]);groups.get(id).push(x);}
  // Decode only the necessary files, then copy the relevant audio snippets.
  const jobs=[...groups];let next=0;
  await Promise.all(Array.from({length:Math.min(3,jobs.length)},async()=>{while(next<jobs.length){const [id,items]=jobs[next++];if(token!==serial)return;const b=await getPack(id,ctx);if(token!==serial)return;const pcm=b.getChannelData(0),ratio=b.sampleRate/d.sampleRate;for(const x of items){const start=Math.round(x.clip[1]*ratio),length=Math.round(x.clip[2]*ratio);if(start+length>pcm.length+2)throw Error('invalid clip');x.pcm=pcm.slice(start,start+length);}}}));
  if(token!==serial||active!==button)return;
  const rate=ctx.sampleRate,gap=Math.round(rate*.025);let length=0;
  for(const x of sequence)length+=x.pcm?x.pcm.length+gap:Math.round(rate*x.pause);
  if(!length)throw Error('empty audio');const b=ctx.createBuffer(1,length,rate),pcm=b.getChannelData(0);let offset=0;
  for(const x of sequence){if(x.pcm){pcm.set(x.pcm,offset);offset+=x.pcm.length+gap;}else offset+=Math.round(rate*x.pause);}
  const s=ctx.createBufferSource();s.buffer=b;s.connect(ctx.destination);source=s;
  s.onended=()=>{if(token===serial&&source===s){source=null;try{s.disconnect();}catch(e){}finish(token,'Đã đọc xong.');}};
  status(button,'Đang đọc tiếng Việt (giọng TAT)…');s.start();
 }catch(e){if(token===serial)finish(token,'Chưa tải được âm thanh TAT. Kiểm tra kết nối mạng hoặc tải lại trang rồi bấm nghe lại.');}
}
function speak(button){
 if(active===button){stop('Đã dừng.');return;}stop();
 const text=speechText(button.dataset.tatExplanation);if(!text)return;
 if(typeof root.tatStopWordSpeech==='function')root.tatStopWordSpeech();
 if(typeof root.tatStopRestoredAudio==='function')root.tatStopRestoredAudio();
 const token=++serial;active=button;button.textContent='⏹ Dừng đọc';button.setAttribute('aria-pressed','true');
 // Unlock Web Audio on the actual click, including when native speech later fails.
 let ready=Promise.resolve();try{const ctx=getContext();ready=ctx.resume().catch(()=>{});}catch(e){}
 const synth=root.speechSynthesis;let vi=[];try{vi=(synth?.getVoices()||[]).filter(v=>/^vi(?:[-_]|$)/i.test(v.lang));}catch(e){}
 if(!vi.length||typeof root.SpeechSynthesisUtterance!=='function'){fallback(button,text,token,ready);return;}
 try{
  synth.cancel();const u=new root.SpeechSynthesisUtterance(text);u.lang='vi-VN';u.voice=vi.find(v=>/^vi[-_]vn$/i.test(v.lang)&&v.default)||vi.find(v=>/^vi[-_]vn$/i.test(v.lang))||vi[0];u.rate=.85;u.pitch=1;utterance=u;
  status(button,'Đang đọc tiếng Việt (giọng thiết bị)…');
  u.onstart=()=>{if(token===serial){clearTimeout(nativeTimer);nativeTimer=0;}};
  u.onend=()=>{if(token===serial&&utterance===u)finish(token,'Đã đọc xong.');};
  u.onerror=()=>{if(token===serial&&utterance===u)fallback(button,text,token,ready);};
  nativeTimer=setTimeout(()=>{if(token===serial&&utterance===u)fallback(button,text,token,ready);},4500);
  synth.speak(u);if(synth.paused)synth.resume();
 }catch(e){fallback(button,text,token,ready);}
}
root.TATReviewVoice=Object.freeze({concise,html,stop});
if(typeof document!=='undefined'){
 document.addEventListener('click',e=>{const b=e.target.closest?.('.tat-review-voice-button');if(!b)return;e.preventDefault();speak(b);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.addEventListener('pagehide',()=>stop());
 const init=()=>{const panel=document.getElementById('result');if(panel&&typeof MutationObserver!=='undefined')new MutationObserver(()=>{if(active&&(!active.isConnected||panel.classList.contains('hidden')||active.closest('.hidden')))stop();}).observe(panel,{attributes:true,attributeFilter:['class'],childList:true,subtree:true});};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
}
})(typeof window!=='undefined'?window:globalThis);
