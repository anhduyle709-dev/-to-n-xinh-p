const questions=[
{topic:"CÂU 1 · SỐ HỌC",title:"Số bảy trăm linh tám được viết là:",opts:["780","708","718"],correct:1,why:"Bảy trăm linh tám gồm 7 trăm, 0 chục và 8 đơn vị: 708."},
{topic:"CÂU 1 · SỐ HỌC",title:"Số gồm 6 trăm, 3 chục và 9 đơn vị là:",opts:["639","693","609"],correct:0,why:"600 + 30 + 9 = 639."},
{topic:"CÂU 2 · PHÂN SỐ",title:"Hình nào có đúng 1/4 số ô vuông được tô màu?",kind:"fraction",opts:["Hình 1","Hình 2","Hình 3"],correct:2,why:"Hình 3 có 1 ô tô màu trong 4 ô bằng nhau, tức là 1/4."},
{topic:"CÂU 2 · PHÂN SỐ",title:"Hình nào đã khoanh đúng một nửa số quả dâu tây?",kind:"berries",opts:["Hình 1","Hình 2","Hình 3"],correct:1,why:"Hình 2 khoanh 4 trong 8 quả dâu tây: 4/8 = 1/2."},
{topic:"CÂU 3 · PHÉP NHÂN",title:"6 được gấp lên 8 lần. Kết quả là:",opts:["42","48","56"],correct:1,why:"6 × 8 = 48."},
{topic:"CÂU 3 · PHÉP CHIA",title:"Điền số thích hợp: □ : 4 = 9",opts:["32","36","45"],correct:1,why:"Số bị chia = thương × số chia = 9 × 4 = 36."},
{topic:"CÂU 4 · HÌNH HỌC",title:"Hình tròn bên có tâm là điểm nào?",kind:"circleDiagram",opts:["Điểm O","Điểm A","Điểm B"],correct:0,why:"O nằm chính giữa hình tròn nên O là tâm; A và B nằm trên đường tròn."},
{topic:"CÂU 4 · HÌNH HỌC",title:"Hình tròn có bán kính 6 cm. Đường kính dài bao nhiêu?",opts:["6 cm","12 cm","18 cm"],correct:1,why:"Đường kính gấp đôi bán kính: 6 × 2 = 12 cm."},
{topic:"SỐ HỌC",title:"Số liền sau của 899 là:",opts:["898","900","901"],correct:1,why:"Sau 899 là 900."},
{topic:"SỐ HỌC",title:"Trong số 752, chữ số 5 có giá trị là:",opts:["5","50","500"],correct:1,why:"Chữ số 5 ở hàng chục nên có giá trị 50."},
{topic:"PHÉP CỘNG",title:"Tính: 348 + 126 =",opts:["464","474","484"],correct:1,why:"348 + 126 = 474."},
{topic:"PHÉP TRỪ",title:"Tính: 620 − 185 =",opts:["435","445","455"],correct:0,why:"620 − 185 = 435."},
{topic:"PHÉP NHÂN",title:"Tính: 7 × 8 =",opts:["54","56","64"],correct:1,why:"7 × 8 = 56."},
{topic:"PHÉP CHIA",title:"Tính: 72 : 8 =",opts:["8","9","10"],correct:1,why:"72 : 8 = 9."},
{topic:"TÌM X",title:"x − 135 = 240. Giá trị của x là:",opts:["365","375","385"],correct:1,why:"x = 240 + 135 = 375.",},
{topic:"ĐẠI LƯỢNG",title:"5 m bằng bao nhiêu xăng-ti-mét?",opts:["50 cm","500 cm","5000 cm"],correct:1,why:"1 m = 100 cm, vậy 5 m = 500 cm."},
{topic:"ĐẠI LƯỢNG",title:"Nửa giờ bằng bao nhiêu phút?",opts:["15 phút","30 phút","60 phút"],correct:1,why:"Một giờ có 60 phút; nửa giờ là 60 : 2 = 30 phút."},
{topic:"HÌNH HỌC",title:"Hình chữ nhật có chiều dài 8 cm, chiều rộng 3 cm. Chu vi là:",opts:["11 cm","22 cm","24 cm"],correct:1,why:"Chu vi = (8 + 3) × 2 = 22 cm."},
{topic:"HÌNH HỌC",title:"Một hình tứ giác có bao nhiêu cạnh?",opts:["3 cạnh","4 cạnh","5 cạnh"],correct:1,why:"Hình tứ giác có 4 cạnh."},
{topic:"TOÁN CÓ LỜI VĂN",title:"Có 32 quyển vở xếp đều vào 4 chồng. Mỗi chồng có bao nhiêu quyển?",opts:["6 quyển","8 quyển","9 quyển"],correct:1,why:"32 : 4 = 8 quyển."},
{topic:"TOÁN CÓ LỜI VĂN",title:"Mỗi túi có 7 quả cam. 8 túi có tất cả bao nhiêu quả cam?",opts:["48 quả","54 quả","56 quả"],correct:2,why:"7 × 8 = 56 quả cam."},
{topic:"TOÁN CÓ LỜI VĂN",title:"Thư viện có 425 quyển truyện, cho mượn 138 quyển. Thư viện còn bao nhiêu quyển?",opts:["287 quyển","297 quyển","313 quyển"],correct:0,why:"425 − 138 = 287 quyển."},
{topic:"SO SÁNH",title:"Điền dấu thích hợp: 582 □ 528",opts:["<"," >", "="],correct:1,why:"Hai số có cùng 5 trăm; 8 chục lớn hơn 2 chục nên 582 > 528."},
{topic:"TOÁN CÓ LỜI VĂN",title:"Có 9 bàn, mỗi bàn có 4 học sinh. Có tất cả bao nhiêu học sinh?",opts:["13 học sinh","32 học sinh","36 học sinh"],correct:2,why:"9 × 4 = 36 học sinh."}
];;;
let index=0,score=0,chosen=null,completed=[];
const $=id=>document.getElementById(id);
function visual(kind,i){
let svg="";
if(kind==="fraction"){
 const parts=[2,3,4][i];
 svg='<svg viewBox="0 0 150 58" role="img" aria-label="Thanh chia thành '+parts+' ô, ô đầu tiên được tô màu">'+Array.from({length:parts},(_,k)=>{const w=136/parts;return '<rect x="'+(7+k*w)+'" y="7" width="'+(w-1.5)+'" height="42" fill="'+(k===0?'#9ca3af':'#fff')+'" stroke="#303846" stroke-width="1.5"/>';}).join("")+'</svg>';
}
if(kind==="berries"){
 const layouts=[{n:6,cols:3,marked:[0,1]},{n:8,cols:4,marked:[0,1,4,5]},{n:6,cols:3,marked:[2]}];
 const d=layouts[i];
 svg='<div class="berryrow" style="display:grid;grid-template-columns:repeat('+d.cols+',1fr);gap:3px;max-width:150px;margin:auto">'+Array.from({length:d.n},(_,k)=>'<span style="display:flex;align-items:center;justify-content:center;width:30px;height:29px;font-size:21px;'+(d.marked.includes(k)?'outline:1.5px dashed #53627a;border-radius:45%;':'')+'">🍓</span>').join("")+'</div>';
}
if(kind==="circleDiagram"){
 svg='<svg viewBox="0 0 220 150" role="img" aria-label="Hình tròn có đường kính AB và tâm O"><circle cx="110" cy="73" r="61" fill="none" stroke="#303846" stroke-width="2.5"/><path d="M49 73H171" stroke="#303846" stroke-width="2"/><circle cx="110" cy="73" r="4" fill="#303846"/><text x="37" y="79" font-size="17" font-weight="600" fill="#303846">A</text><text x="178" y="79" font-size="17" font-weight="600" fill="#303846">B</text><text x="110" y="99" text-anchor="middle" font-size="16" font-weight="600" fill="#303846">O</text></svg>';
}
return '<div class="figure-card">'+svg+(kind==="circleDiagram"?'':'<small>Hình '+(i+1)+'</small>')+'</div>';
}
function optionContent(q,i){return ["fraction","berries","circleOptions"].includes(q.kind)?visual(q.kind,i):'<span>'+q.opts[i]+'</span>';}
function render(){const q=questions[index];chosen=null;$("currentNum").textContent=index+1;$("progressBar").style.width=(index/questions.length*100)+"%";$("topicTag").textContent=q.topic;$("questionText").textContent=q.title;$("visual").innerHTML=q.kind==="circleDiagram"?visual(q.kind,0):"";$("feedback").className="feedback hidden";$("nextBtn").disabled=true;$("nextBtn").textContent=index===questions.length-1?"Xem kết quả ✓":"Câu tiếp theo →";$("answers").innerHTML=q.opts.map((v,i)=>'<button class="answer" data-i="'+i+'"><span class="letter">'+ "ABC"[i]+'</span><span class="choice-art">'+optionContent(q,i)+'</span></button>').join("");document.querySelectorAll(".answer").forEach(b=>b.onclick=()=>selectAnswer(Number(b.dataset.i)));renderDots();}
function renderDots(){$("dots").innerHTML=questions.map((q,i)=>'<span class="dot '+(completed[i]===true?"done":completed[i]===false?"missed":i===index?"active":"")+'">'+(i+1)+'</span>').join("");}
function selectAnswer(i){if(chosen!==null)return;chosen=i;const q=questions[index],good=i===q.correct;completed[index]=good;if(good)score++;document.querySelectorAll(".answer").forEach((b,j)=>{b.disabled=true;if(j===q.correct)b.classList.add("correct");if(j===i&&!good)b.classList.add("wrong");});$("score").textContent=score;$("feedback").className="feedback "+(good?"good":"bad");$("feedback").textContent=(good?"🎉 Chính xác! ":"💡 Chưa đúng. ")+q.why;$("nextBtn").disabled=false;renderDots();}
function finish(){$("quiz").classList.add("hidden");$("result").classList.remove("hidden");const pct=Math.round(score/questions.length*100);$("finalScore").textContent=score+"/"+questions.length;$("percent").textContent=pct+"%";$("stars").textContent=score>=22?"⭐⭐⭐":score>=16?"⭐⭐☆":"⭐☆☆";$("resultTitle").textContent=score>=22?"Xuất sắc!":score>=16?"Làm tốt lắm!":"Cố gắng thêm nhé!";const wrong=questions.length-score;$("resultText").textContent=wrong>2?"Bạn sai "+wrong+" câu rồi! Ôi, đề này hơi khó nhằn — khởi động lại trí nhớ rồi thử lần nữa nhé! 🐮📚":"Bạn đã trả lời đúng "+score+" trên "+questions.length+" câu. Cùng cố gắng phát huy nhé!";$("review").innerHTML=questions.map((q,i)=>'<div class="review-row"><span>Câu '+(i+1)+': '+q.title+'</span><b>'+(completed[i]?"✓ Đúng":"✗ Chưa đúng")+'</b></div>').join("");}
function initWorksheet(){
  const bind=(id,event,handler)=>{const el=document.getElementById(id);if(el)el.addEventListener(event,handler);else console.warn("[ToanXinhDep] Thiếu phần tử #"+id);};
  bind("startBtn","click",()=>{const welcome=document.getElementById("welcome"),quiz=document.getElementById("quiz"),result=document.getElementById("result");if(!welcome||!quiz||!result)return;welcome.classList.add("hidden");result.classList.add("hidden");quiz.classList.remove("hidden");index=0;score=0;completed=[];const scoreEl=document.getElementById("score");if(scoreEl)scoreEl.textContent="0";render();});
  bind("nextBtn","click",()=>{if(chosen===null)return;if(index===questions.length-1)finish();else{index++;render();}});
  bind("quitBtn","click",()=>{if(window.confirm("Thoát bài và quay lại trang đầu?")){const quiz=document.getElementById("quiz"),welcome=document.getElementById("welcome");if(quiz&&welcome){quiz.classList.add("hidden");welcome.classList.remove("hidden");}}});
  bind("retryBtn","click",()=>{const result=document.getElementById("result"),welcome=document.getElementById("welcome");if(result&&welcome){result.classList.add("hidden");welcome.classList.remove("hidden");}});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initWorksheet,{once:true});else initWorksheet();
