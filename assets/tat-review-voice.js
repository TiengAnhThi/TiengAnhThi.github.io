/* TAT: lời giải ngắn bằng văn bản, chỉ dùng trong màn hình kết quả.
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
 q=q||{};const a=key(q),p=clean(q.prompt),t=clean(q.explain),type=q.type||'',f=clean(fallback);
 if(type==='order')return f||('Câu đúng: '+end(a)+'. Chưa có phân tích cấu trúc riêng đã được kiểm chứng.');
 // Only display the stored, question-specific explanation. Avoid guessing a grammatical rule from a keyword.
 const note=!generic(t)?end(t):'';
 let full='';
 if(typeof q.answer==='string'&&typeof q.before==='string'&&typeof q.after==='string')full=q.before+q.answer+q.after;
 else if(typeof q.answer==='string'&&['fill','listen'].includes(type)&&(p.match(/_{2,}/g)||[]).length===1)full=p.replace(/_{2,}/,()=>q.answer);
 if(full&&!/^(?:unscramble|give the correct form|complete the comparative|complete the missing|rewrite)/i.test(full)){
  const completed='Câu hoàn chỉnh: '+end(full);
  return [note,completed].filter(Boolean).join(' ');
 }
 if(note)return note;
 if(f&&!generic(f))return f;
 return 'Chưa có lời giải chi tiết đã được kiểm chứng cho câu này. Đối chiếu đáp án và dữ kiện đề bài.';
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function html(q,fallback,format){const t=concise(q,fallback);return `<div class="tat-review-voice"><p><b>Giải thích:</b> <span class="tat-review-voice-text">${format?format(t):esc(t)}</span></p></div>`;}
// Giữ stop rỗng để tương thích với trang cũ còn trong bộ nhớ đệm.
root.TATReviewVoice=Object.freeze({concise,html,stop(){}});
})(typeof window!=='undefined'?window:globalThis);
