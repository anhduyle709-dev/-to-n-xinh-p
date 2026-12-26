const questions = [
 {topic:"SỐ HỌC",title:"Số năm trăm bốn mươi hai được viết là:",opts:["524","542","544"],correct:1,why:"Năm trăm = 500, bốn mươi = 40, hai = 2. Vậy số cần viết là 542."},
 {topic:"SỐ HỌC",title:"Số gồm 8 trăm, 7 chục và 6 đơn vị là:",opts:["870","876","874"],correct:1,why:"800 + 70 + 6 = 876."},
 {topic:"PHÂN SỐ",title:"Hình nào có 1/4 số ô vuông được tô màu?",visual:"quarters",opts:["Hình 1","Hình 2","Hình 3"],correct:2,why:"Hình 3 có 4 ô bằng nhau và 1 ô được tô màu. Đó là 1/4."},
 {topic:"PHÂN SỐ",title:"Nhóm nào đã khoanh đúng 1/2 số quả dâu tây?",visual:"berries",opts:["Hình 1","Hình 2","Hình 3"],correct:1,why:"Hình 2 khoanh 4 trong tổng số 8 quả dâu tây, tức là 1/2."},
 {topic:"PHÉP NHÂN",title:"7 gấp lên 7 lần, ta được kết quả là:",opts:["12","32","49"],correct:2,why:"7 gấp lên 7 lần nghĩa là 7 × 7 = 49."},
 {topic:"PHÉP CHIA",title:"Điền số thích hợp: □ : 5 = 7",opts:["35","40","50"],correct:0,why:"Muốn tìm số bị chia, ta lấy thương nhân với số chia: 7 × 5 = 35."},
 {topic:"HÌNH HỌC",title:"Hình tròn bên có tâm là điểm nào?",visual:"circle",opts:["Điểm O","Điểm A","Điểm B"],correct:0,why:"Tâm hình tròn là điểm O nằm chính giữa hình tròn."},
 {topic:"ĐẠI LƯỢNG",title:"Một hình tròn có bán kính 4 cm. Đường kính dài bao nhiêu?",opts:["4 cm","8 cm","10 cm"],correct:1,why:"Đường kính bằng 2 lần bán kính: 4 × 2 = 8 cm."},
 {topic:"PHÉP TÍNH",title:"Tính: 125 + 234 = ?",opts:["349","359","369"],correct:1,why:"125 + 234 = 359."},
 {topic:"TOÁN CÓ LỜI VĂN",title:"Lan có 24 chiếc kẹo, chia đều cho 4 bạn. Mỗi bạn được bao nhiêu chiếc?",opts:["5 chiếc","6 chiếc","8 chiếc"],correct:1,why:"24 : 4 = 6. Mỗi bạn được 6 chiếc kẹo."}
];
let index=0, score=0, chosen=null, completed=[], soundOn=true;
const $=id=>document.getElementById(id);
function renderVisual(type){
 if(type==="quarters") return `<div class="fraction-shape"><span></span><span></span><span></span><span class="shaded"></span></div>`;
 if(type==="berries") return `<div class="strawberries">${Array.from({length:8},(_,i)=>`<span class="berry" style="${i<4?'outline:1px dashed #e3a64f;border-radius:50%;padding:2px':''}">🍓</span>`).join("")}</div>`;
 if(type==="circle") return `<svg width="190" height="140" viewBox="0 0 190 140" role="img" aria-label="Hình tròn tâm O"><circle cx="95" cy="70" r="57" fill="none" stroke="#34445c" stroke-width="2"/><line x1="38" y1="70" x2="152" y2="70" stroke="#34445c" stroke-width="1.7"/><circle cx="95" cy="70" r="3.5" fill="#34445c"/><text x="95" y="88" text-anchor="middle" font-size="12" fill="#34445c">O</text><text x="25" y="74" font-size="13" fill="#34445c">A</text><text x="160" y="74" font-size="13" fill="#34445c">B</text></svg>`;
 return "";
}
function render(){
 const q=questions[index]; chosen=null;
 $("currentNum").textContent=index+1; $("progressBar").style.width=`${index/questions.length*100}%`;
 $("topicTag").textContent=q.topic; $("questionText").textContent=q.title; $("visual").innerHTML=renderVisual(q.visual);
 $("questionType").textContent="Chọn một đáp án đúng"; $("feedback").className="feedback hidden"; $("nextBtn").disabled=true;
 $("nextBtn").textContent=index===questions.length-1?"Xem kết quả ✓":"Câu tiếp theo →";
 $("answers").innerHTML=q.opts.map((o,i)=>`<button class="answer" data-i="${i}"><span class="letter">${"ABC"[i]}</span><span>${o}</span></button>`).join("");
 document.querySelectorAll(".answer").forEach(b=>b.addEventListener("click",()=>selectAnswer(Number(b.dataset.i))));
 $("score").textContent=score; renderDots();
}
function renderDots(){
 $("dots").innerHTML=questions.map((q,i)=>`<span class="dot ${completed[i]===true?'done':completed[i]===false?'missed':i===index?'active':''}">${i+1}</span>`).join("");
}
function selectAnswer(i){
 if(chosen!==null)return; chosen=i; const q=questions[index], good=i===q.correct;
 completed[index]=good; if(good)score++;
 document.querySelectorAll(".answer").forEach((b,j)=>{b.disabled=true;if(j===q.correct)b.classList.add("correct");if(j===i&&!good)b.classList.add("wrong");});
 $("score").textContent=score; $("feedback").className=`feedback ${good?'good':'bad'}`;
 $("feedback").textContent=(good?"🎉 Chính xác! ":"💡 Chưa đúng rồi. ")+q.why;
 $("nextBtn").disabled=false; renderDots();
}
function finish(){
 $("quiz").classList.add("hidden"); $("result").classList.remove("hidden");
 const pct=Math.round(score/questions.length*100);
 $("finalScore").textContent=`${score}/${questions.length}`; $("percent").textContent=pct+"%";
 $("stars").textContent=score>=9?"⭐⭐⭐":score>=6?"⭐⭐☆":"⭐☆☆";
 $("resultTitle").textContent=score===10?"Xuất sắc!":score>=7?"Làm tốt lắm!":"Cố gắng thêm nhé!";
 $("resultText").textContent=`Bạn đã trả lời đúng ${score} trên ${questions.length} câu. Hãy xem lại những câu chưa đúng nhé!`;
 $("review").innerHTML=questions.map((q,i)=>`<div class="review-row"><span>Câu ${i+1}: ${q.title}</span><b>${completed[i]?"✓ Đúng":"✗ Chưa đúng"}</b></div>`).join("");
}
$("startBtn").onclick=()=>{$("welcome").classList.add("hidden");$("result").classList.add("hidden");$("quiz").classList.remove("hidden");index=0;score=0;completed=[];render();};
$("nextBtn").onclick=()=>{if(chosen===null)return;if(index===questions.length-1)finish();else{index++;render();}};
$("quitBtn").onclick=()=>{if(confirm("Bạn muốn thoát bài và bắt đầu lại từ đầu?")){$("quiz").classList.add("hidden");$("welcome").classList.remove("hidden");}};
$("retryBtn").onclick=()=>{$("result").classList.add("hidden");$("welcome").classList.remove("hidden");};
$("soundBtn").onclick=()=>{soundOn=!soundOn;$("soundBtn").textContent=soundOn?"🔔":"🔕";};
