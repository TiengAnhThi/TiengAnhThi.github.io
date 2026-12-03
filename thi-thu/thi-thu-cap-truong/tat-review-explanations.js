/* TAT - lời giải bài gốc lớp 3 và lớp 6.
 * Dùng cùng cách phân tích câu sai như phần ôn tập TAT, giữ nguyên dữ liệu/đáp án gốc.
 * Chỉ suy luận quy tắc từ nội dung đã có; không tự nhận là đáp án chính thức. */
(function(){
'use strict';
function tatExpected(q){return [q.answer,...(Array.isArray(q.acceptedAnswers)?q.acceptedAnswers:[]),...(Array.isArray(q.alternatives)?q.alternatives:[])];}
function tatAnswerMatches(q,value){return tatExpected(q).some(a=>norm(value)===norm(a));}
function tatGrammarLines(q){
 const a=String(q.answer||'').trim(), lines=[];
 const add=(s)=>lines.push(s);
 // Explicit, high-confidence patterns; do not parse unknown structures by guessing.
 if(/^Where are your mom and dad\?\s*[-–—]\s*They are in the living room\.?$/i.test(a)){
  add('Câu hỏi: Where + are + your mom and dad?');add('Where – từ để hỏi nơi chốn; are – động từ to be; your mom and dad – chủ ngữ. Your là từ hạn định sở hữu, không phải động từ.');add('Câu trả lời: They (chủ ngữ) + are (to be) + in the living room (cụm giới từ chỉ nơi chốn).');return lines;
 }
 let m=a.match(/^(My [a-z ]+) (is|are) (new|old|big|small|long|short|clean) and (new|old|big|small|long|short|clean)\.?$/i);
 if(m){add('Cấu trúc: S + to be + tính từ + and + tính từ.');add('S – Chủ ngữ: '+m[1]+'.');add('V – Động từ to be: '+m[2]+'.');add('Bổ ngữ: '+m[3]+' and '+m[4]+'. Cả hai là tính từ miêu tả chủ ngữ; không phải động từ hay tân ngữ.');return lines;}
 m=a.match(/^((?:This is|Meet) [A-Z][a-z]+)\. (He|She) is my (father|mother|brother|sister|grandfather|grandmother|cousin|friend|uncle|aunt)\.$/);
 if(m){add(m[1].startsWith('Meet ')?'Meet + tên: câu giới thiệu người, động từ meet ở dạng nguyên mẫu.':'This is + tên: giới thiệu người.');add(m[2]+' – chủ ngữ; is – động từ to be; my '+m[3]+' – cụm danh từ làm bổ ngữ. My là từ hạn định sở hữu.');return lines;}
 m=a.match(/^(Those|These) are (maps and photos|photos and maps|my pens and pencils|my pencils and pens)\.?$/i);
 if(m){add(m[1]+' – đại từ chỉ định số nhiều, làm chủ ngữ; are – động từ to be; '+m[2]+' – cụm danh từ làm bổ ngữ.');return lines;}
 m=a.match(/^(He|She|I|[A-Z][a-z]+|The little boy) (am|is|are) (\w+) years old\.?$/);
 if(m){add('Cấu trúc hỏi/giới thiệu tuổi: S + to be + số tuổi + years old.');add('Chủ ngữ: '+m[1]+'; động từ to be: '+m[2]+'; bổ ngữ chỉ tuổi: '+m[3]+' years old.');return lines;}
 m=a.match(/^(Is|Are) (your [a-z ]+?) (in|on|under|near|behind|next to) (the [a-z ]+)\?$/i);
 if(m){add('Câu hỏi Yes/No với to be: '+m[1]+' + '+m[2]+' + '+m[3]+' '+m[4]+'?');add(m[2]+' – chủ ngữ; '+m[1]+' – động từ to be; '+m[3]+' '+m[4]+' – cụm giới từ chỉ vị trí.');return lines;}
 m=a.match(/^(Do|Does) (I|you|we|they|he|she|[A-Z][a-z]+) like ([a-z]+)\?$/);
 if(m){add('Câu hỏi hiện tại đơn: '+m[1]+' (trợ động từ) + '+m[2]+' (chủ ngữ) + like (động từ nguyên mẫu) + '+m[3]+'?');return lines;}
 m=a.match(/^There (is|are) (.+?) (in|on|under|next to) (the [a-z ]+)\.?$/i);
 if(m&&!/\band\b/.test(m[2])){add('Cấu trúc chỉ sự tồn tại: There + '+m[1]+' + '+m[2]+' + '+m[3]+' '+m[4]+'.');add('There is dùng với danh từ số ít hoặc không đếm được; there are dùng với danh từ số nhiều.');return lines;}
 return lines;
}
function tatPhanTichBoSung(q){if(!q||q.type!=='order')return '';const lines=tatGrammarLines(q);return lines.length?['📘 PHÂN TÍCH BỔ SUNG',...lines].join('\n'):'';}
function tatOrderNote(q){const a=String(q.answer||'').trim();const variants=tatExpected(q).slice(1).filter(x=>typeof x==='string'&&x.trim()&&x!==a);return variants.length?' Cách xếp khác cũng được chấp nhận: '+[...new Set(variants)].join(' / '):'';}
function ioeGiaiThichSapXep(q){
 const a=String(q.answer||'').trim();let note=String(q.explain||q.explanation||'').trim();
 if(note.startsWith('Câu đúng: '+a))note=note.slice(('Câu đúng: '+a).length).replace(/^\s*\.?\s*/,'');
 if(/^(Đọc kỹ đề bài|Sắp xếp đúng|Trật tự câu đúng|Xếp từ theo thứ tự|Sắp xếp các từ|Chú ý thứ tự từ|Chú ý trật tự từ và cụm từ|Giữ các cụm từ có nghĩa)/i.test(note))note='';
 // Prefer explicit bank explanation; do not manufacture an analysis for an unknown pattern.
 return 'Câu đúng: '+a+(/[.!?]$/.test(a)?'':'.')+(note?' '+note:'')+tatOrderNote(q)+(note||tatGrammarLines(q).length?'':' Chưa có phân tích ngữ pháp riêng đã được kiểm chứng cho câu này.');
}



const str=x=>String(x??'').trim();
const lower=x=>str(x).toLowerCase();
const sentence=s=>str(s).replace(/\s+/g,' ');
const normalize=s=>sentence(s).normalize('NFKC').toLowerCase().replace(/[^a-z0-9\p{L}]+/gu,' ').trim();
const textOption=q=>q.mode==='choice'?q.options['ABCD'.indexOf(q.answer)]||'':'';
function completed(q){
 const raw=str(q.prompt),a=str(q.answer);
 if(q.mode!=='text')return '';
 if(/_{2,}/.test(raw))return raw.replace(/_{2,}/,a);
 return raw;
}
function explainSound(q){
 const p=lower(q.prompt),opts=(q.options||[]).map(lower);
 if(p.includes('stress')){
   if(opts.includes('admire'))return 'Trọng âm: busy /ˈbɪzi/, sleepy /ˈsliːpi/, peaceful /ˈpiːsfəl/ nhấn âm tiết 1; admire /ədˈmaɪə(r)/ nhấn âm tiết 2.';
   if(opts.includes('behind'))return 'Trọng âm: clever, station, island nhấn âm tiết 1; behind /bɪˈhaɪnd/ nhấn âm tiết 2.';
   if(opts.includes('careful'))return 'Trọng âm: correct, invite, control nhấn âm tiết 2; careful /ˈkeəfəl/ nhấn âm tiết 1.';
   if(opts.includes('explain'))return 'Trọng âm: money, enter, lucky nhấn âm tiết 1; explain /ɪkˈspleɪn/ nhấn âm tiết 2.';
   return 'Xác định âm tiết được nhấn mạnh trong mỗi từ, rồi tìm từ có vị trí trọng âm khác ba từ còn lại.';
 }
 if(p.includes('(-ed)'))return 'Đuôi -ed có thể đọc /t/, /d/ hoặc /ɪd/. Booked, washed, hoped kết thúc bằng âm /t/; scared kết thúc bằng /d/.';
 if(p.includes('(u)'))return 'Funny, such, under có chữ u đọc /ʌ/; buy có chữ u nằm trong cụm uy đọc /aɪ/.';
 if(p.includes('(c)'))return 'Cathedral có chữ c đầu từ đọc /k/; ancient, delicious, ocean có chữ c tương ứng đọc /ʃ/.';
 if(p.includes('(h)'))return 'Hour có h câm; hotel, honey và house đều phát âm /h/ ở đầu từ.';
 return 'Chỉ so sánh phần được yêu cầu (âm gạch chân hoặc trọng âm), không chọn theo cách viết của toàn bộ từ.';
}
function grammar(q){
 const p=lower(q.prompt), a=lower(q.answer), correct=lower(textOption(q));
 const combined=p+' '+correct;
 if(/different sound|pronounced differently|underlined part|main stress|position of the main stress/.test(p))return explainSound(q);
 if(/odd one out/.test(p)){if((q.options||[]).some(x=>lower(x)==='animal'))return 'Animal là danh từ chỉ nhóm động vật nói chung; hippo, panda, giraffe là tên các con vật cụ thể. Từ chỉ nhóm chung là từ khác loại.';return 'Xác định nhóm nghĩa chung của ba từ; từ còn lại không cùng nhóm sẽ là đáp án.';}
 if(/part (that needs correction|needs correction)|underlined part that needs correction/.test(p)){
   if(/much interesting|most convenient/.test(p))return 'Câu có “than” cần dùng dạng so sánh hơn, ví dụ more interesting / more convenient; không dùng much interesting hoặc most convenient trong cấu trúc này.';
   if(/how much pages/.test(p))return 'Pages là danh từ đếm được số nhiều nên dùng “How many pages”, không dùng “How much pages”.';
   if(/slowlier/.test(p))return 'Trạng từ của slow là slowly; dạng so sánh hơn là more slowly, không phải slowlier.';
   if(/children receives/.test(p))return 'Children là chủ ngữ số nhiều, động từ hiện tại đơn giữ nguyên dạng receive, không thêm -s.';
   if(/when time will/.test(p))return 'Câu hỏi về thời điểm dùng “What time ...?” hoặc “When ...?”, không ghép “When time ...”.';
   return 'Kiểm tra sự hòa hợp chủ ngữ – động từ, dạng từ, giới từ và cấu trúc câu; chỉ chọn thành phần thực sự sai.';
 }
 if(/right now|at present|at the moment|look!|\bnow\b/.test(p)&&/usually|always|often|every day/.test(p))return 'Đối chiếu hai thì: thói quen dùng hiện tại đơn; hành động đang xảy ra dùng hiện tại tiếp diễn (am/is/are + V-ing).';
 if(/right now|at present|at the moment|look!|\bnow\b/.test(p))return 'Dấu hiệu thời gian cho thấy hành động đang diễn ra: dùng hiện tại tiếp diễn, S + am/is/are + V-ing; chọn am/is/are theo chủ ngữ.';
 if(/every day|usually|always|often|regularly/.test(p)&&/\b(does|do|is|are|has|have|go|goes|play|plays|watch|watches|listen|listens|drive|drives)\b/.test(combined))return 'Đây là thói quen ở hiện tại đơn. I/you/we/they dùng động từ nguyên mẫu; he/she/it thường thêm -s/-es; phủ định dùng do not/does not.';
 if(/\bthan\b|comparative|comparison sentence/.test(combined))return 'So sánh hơn: tính từ ngắn thường thêm -er + than (big → bigger); tính từ dài thường dùng more + tính từ + than. Với động từ/trạng từ, xét cấu trúc riêng.';
 if(/\b(some|any)\b/.test(combined))return 'Some thường dùng trong câu khẳng định; any thường dùng trong câu hỏi và phủ định. Chú ý cách dùng theo từng vế của câu.';
 if(/\b(should|shouldn't|must|mustn't|can|cannot)\b/.test(combined))return 'Sau động từ khuyết thiếu should/must/can, dùng động từ nguyên mẫu không “to”. Xét nghĩa để chọn lời khuyên, sự bắt buộc hoặc điều cấm.';
 if(/\b(in the morning|in the afternoon|in the evening|on friday|on monday|at night|at [0-9])\b/.test(combined))return 'Giới từ thời gian: in + buổi trong ngày; on + thứ/ngày; at + giờ hoặc địa điểm cụ thể. Đọc cả cụm thời gian trước khi chọn.';
 if(/there (is|are)|\b(is there|are there)\b/.test(combined))return 'There is đi với danh từ số ít; there are đi với danh từ số nhiều. Câu hỏi đảo is/are lên trước there.';
 if(/\b(where|what|who|which|when|why|how)\b/.test(p)&&/\?/.test(p))return 'Xác định từ hỏi (who = ai, where = ở đâu, when = khi nào, what = cái gì), rồi chọn câu trả lời đúng thông tin được hỏi.';
 if(/\b(nationality|country)\b/.test(p))return 'Phân biệt tên quốc gia (ví dụ Denmark, Argentina) với quốc tịch (ví dụ Canadian, Korean).';
 if(/look at the picture|what is (between|opposite)|according to the picture/.test(p))return 'Dựa vào đúng chi tiết trong hình: đối tượng, vị trí, màu sắc hoặc hoạt động; tránh chọn chỉ vì đáp án có từ quen thuộc.';
 if(/\b(reading|passage|text|story)\b/.test(p)&&q.passage)return 'Đọc đoạn văn kèm câu hỏi, tìm thông tin liên quan và so sánh từng lựa chọn với nội dung đã nêu.';
 if(/\b(what is the name of|which is|what is a)\b/.test(p))return 'Đây là câu phân loại từ vựng. Đọc nghĩa của từng lựa chọn, rồi xác định từ thuộc đúng nhóm được hỏi.';
 if(/\b(choose the correct sentence|correct sentence)\b/.test(p))return 'So sánh cấu trúc của bốn câu: chia động từ, giới từ, số ít/số nhiều và trật tự từ. Chỉ một câu phù hợp đầy đủ.';
 if(/\b(like|likes|hobby|favourite|favorite)\b/.test(p))return 'Đọc ngữ cảnh về sở thích và hoạt động; chú ý từ loại và cách dùng động từ đi kèm.';
 if(q.illustration)return 'Quan sát hình minh họa, đối chiếu chi tiết trong tranh với từng phương án. Đáp án TAT đã được đối chiếu từ ảnh mẫu.';
 return 'Dựa vào ngữ cảnh câu và nghĩa của từng phương án để chọn từ/cấu trúc phù hợp; kiểm tra chủ ngữ, dạng động từ và các từ đứng trước/sau chỗ trống.';
}
function findEvidence(q){
 const passage=sentence(q.passage||'');
 if(!passage||q.illustration||passage.startsWith('Hình minh họa:'))return '';
 const statements=passage.match(/[^.!?]+[.!?]?/g)||[passage];
 const ignore=new Set(['the','a','an','is','are','was','were','and','in','on','of','at','to','with','this','that','he','she','it','they','their','his','her','for','has','have','do','does','not']);
 const target=new Set(normalize(q.prompt).split(' ').filter(x=>x.length>2&&!ignore.has(x)));
 let best='',score=0;
 for(const part of statements){const words=normalize(part).split(' ');const matches=words.filter(w=>target.has(w)).length;if(matches>score){score=matches;best=part.trim();}}
 return score>=2?best:'';
}
function explain(q,answer,isCorrect){
 const steps=[];const add=(label,text)=>{if(String(text||'').trim())steps.push({label,text:String(text).trim()});};
 const key=String(q.answer||'');const note=String(q.explanation||q.explain||'').trim();
 if(q.mode==='order'){
  add('Cách sắp xếp',ioeGiaiThichSapXep({...q,type:'order',explain:note}));
  const analysis=tatPhanTichBoSung({...q,type:'order'});if(analysis)add('Phân tích cấu trúc',analysis);
 }else{
  if(note&&!/^Đọc kỹ đề bài và kiểm tra/i.test(note))add('Giải thích từ dữ liệu câu hỏi',note);
  if(q.mode==='text'){const full=completed(q);if(full&&full!==q.prompt)add('Câu / từ hoàn chỉnh',full);}
  if(q.mode==='choice'&&textOption(q)&&/_{2,}/.test(q.prompt)&&((q.prompt.match(/_{2,}/g)||[]).length===1))add('Câu hoàn chỉnh',q.prompt.replace(/_{2,}/,()=>textOption(q)));
  if(!note)add('Lưu ý','Chưa có lời giải chi tiết đã được kiểm chứng cho câu này. Đối chiếu đáp án và dữ kiện đề bài.');
 }
 if(isCorrect===false)add('Đối chiếu','Đáp án của bạn: '+(String(answer||'').trim()||'Chưa trả lời')+'. Đáp án TAT: '+key+'.');
 return {steps,completed:completed(q)};
}
window.TATOriginalReview=Object.freeze({explain,completed});
})();
