const questions=[
{topic:"CÂU 1 · SỐ HỌC",title:"Số năm trăm bốn mươi hai được viết là:",opts:["524","542","544"],correct:1,why:"Năm trăm = 500, bốn mươi = 40, hai = 2. Vậy viết là 542."},
{topic:"CÂU 1 · SỐ HỌC",title:"Số gồm 8 trăm, 7 chục và 6 đơn vị là:",opts:["870","876","874"],correct:1,why:"800 + 70 + 6 = 876."},
{topic:"CÂU 2 · PHÂN SỐ",title:"Hình nào dưới đây có đúng 1/4 số ô vuông được tô màu?",kind:"fraction",opts:["Hình 1","Hình 2","Hình 3"],correct:2,why:"Hình 3 có 1 ô được tô màu trong tổng số 4 ô bằng nhau."},
{topic:"CÂU 2 · PHÂN SỐ",title:"Hình nào đã khoanh đúng 1/2 số quả dâu tây?",kind:"berries",opts:["Hình 1","Hình 2","Hình 3"],correct:1,why:"Hình 2 khoanh 4 quả trong tổng số 8 quả, tức là một nửa."},
{topic:"CÂU 3 · PHÉP NHÂN",title:"7 gấp lên 7 lần, ta được kết quả là:",opts:["12","32","49"],correct:2,why:"7 × 7 = 49."},
{topic:"CÂU 3 · PHÉP CHIA",title:"Cho phép tính: □ : 5 = 7. Số thích hợp điền vào ô trống là:",opts:["35","40","50"],correct:0,why:"Muốn tìm số bị chia, lấy thương nhân với số chia: 7 × 5 = 35."},
{topic:"CÂU 4 · HÌNH HỌC",title:"Hình tròn nào có tâm là điểm O?",kind:"circles",opts:["Hình 1","Hình 2","Hình 3"],correct:0,why:"Tâm hình tròn là điểm nằm chính giữa hình tròn. Ở Hình 1, điểm O nằm chính giữa."},
{topic:"CÂU 4 · HÌNH HỌC",title:"Một hình tròn có bán kính 4 cm. Đường kính hình tròn đó dài là:",opts:["4 cm","8 cm","10 cm"],correct:1,why:"Đường kính bằng 2 lần bán kính: 4 × 2 = 8 cm."},
{topic:"SỐ HỌC",title:"Số liền trước của 500 là:",opts:["499","501","490"],correct:0,why:"Số liền trước của 500 là 499."},
{topic:"SỐ HỌC",title:"Trong số 638, chữ số 3 có giá trị là:",opts:["3","30","300"],correct:1,why:"Chữ số 3 ở hàng chục nên có giá trị là 30."},
{topic:"PHÉP CỘNG",title:"Tính: 236 + 152 =",opts:["378","388","398"],correct:1,why:"236 + 152 = 388."},
{topic:"PHÉP TRỪ",title:"Tính: 700 − 245 =",opts:["455","465","545"],correct:0,why:"700 − 245 = 455."},
{topic:"PHÉP NHÂN",title:"Tính: 8 × 7 =",opts:["54","56","64"],correct:1,why:"8 × 7 = 56."},
{topic:"PHÉP CHIA",title:"Tính: 54 : 6 =",opts:["8","9","10"],correct:1,why:"54 : 6 = 9."},
{topic:"TÌM X",title:"x + 125 = 300. Giá trị của x là:",opts:["175","185","425"],correct:0,why:"x = 300 − 125 = 175."},
{topic:"ĐẠI LƯỢNG",title:"3 m bằng bao nhiêu xăng-ti-mét?",opts:["30 cm","300 cm","3000 cm"],correct:1,why:"1 m = 100 cm nên 3 m = 300 cm."},
{topic:"ĐẠI LƯỢNG",title:"1 giờ 30 phút bằng bao nhiêu phút?",opts:["60 phút","90 phút","130 phút"],correct:1,why:"1 giờ = 60 phút; 60 + 30 = 90 phút."},
{topic:"HÌNH HỌC",title:"Một hình vuông có cạnh 5 cm. Chu vi hình vuông là:",opts:["10 cm","20 cm","25 cm"],correct:1,why:"Chu vi hình vuông = 5 × 4 = 20 cm."},
{topic:"HÌNH HỌC",title:"Hình tam giác có bao nhiêu cạnh?",opts:["2 cạnh","3 cạnh","4 cạnh"],correct:1,why:"Hình tam giác có 3 cạnh và 3 đỉnh."},
{topic:"TOÁN CÓ LỜI VĂN",title:"Lan có 24 nhãn vở, chia đều cho 4 bạn. Mỗi bạn được bao nhiêu nhãn vở?",opts:["5 nhãn","6 nhãn","8 nhãn"],correct:1,why:"24 : 4 = 6 nhãn vở."},
{topic:"TOÁN CÓ LỜI VĂN",title:"Mỗi hộp có 8 chiếc bút. 6 hộp có tất cả bao nhiêu chiếc bút?",opts:["14 chiếc","42 chiếc","48 chiếc"],correct:2,why:"8 × 6 = 48 chiếc bút."},
{topic:"TOÁN CÓ LỜI VĂN",title:"Một cửa hàng có 350 kg gạo, đã bán 125 kg. Cửa hàng còn lại bao nhiêu ki-lô-gam gạo?",opts:["225 kg","235 kg","475 kg"],correct:0,why:"350 − 125 = 225 kg."},
{topic:"SO SÁNH",title:"Điền dấu thích hợp: 407 □ 470",opts:[" > "," < "," = "],correct:1,why:"Cùng có 4 trăm; 0 chục nhỏ hơn 7 chục nên 407 < 470."},
{topic:"TOÁN CÓ LỜI VĂN",title:"Có 5 hàng ghế, mỗi hàng 9 học sinh. Có tất cả bao nhiêu học sinh?",opts:["14 học sinh","40 học sinh","45 học sinh"],correct:2,why:"5 × 9 = 45 học sinh."}
];;
let index=0,score=0,chosen=null,completed=[];
const $=id=>document.getElementById(id);
function visual(kind,i){
let svg="";
if(kind==="fraction"||kind==="halves"){const count=kind==="fraction"?[2,3,1][i]:[1,2,3][i];svg='<svg viewBox="0 0 112 50">'+Array.from({length:4},(_,k)=>'<rect x="'+(k*27+2)+'" y="5" width="25" height="38" rx="2" fill="'+(k<count?'#aeb9c8':'#fff')+'" stroke="#53627a" stroke-width="1.4"/>').join("")+'</svg>';}
if(kind==="berries"){const selected=[[0,1,2],[0,1,2,3],[0,1,2,4,5]][i];svg='<div class="berryrow">'+Array.from({length:8},(_,k)=>'<span style="display:inline-block;padding:1px 2px;'+(selected.includes(k)?'outline:1px dashed #df9d4b;border-radius:50%;':'')+'">🍓</span>').join("")+'</div>';}
if(kind==="circles"){const px=[56,34,82][i];svg='<svg viewBox="0 0 112 60"><circle cx="56" cy="28" r="23" fill="none" stroke="#53627a" stroke-width="2"/><circle cx="'+px+'" cy="28" r="3" fill="#53627a"/><text x="'+px+'" y="46" text-anchor="middle" font-size="10">O</text></svg>';}
return '<div class="figure-card">'+svg+'<small>Hình '+(i+1)+'</small></div>';
}
function optionContent(q,i){return q.kind?visual(q.kind,i):'<span>'+q.opts[i]+'</span>';}
function render(){const q=questions[index];chosen=null;$("currentNum").textContent=index+1;$("progressBar").style.width=(index/questions.length*100)+"%";$("topicTag").textContent=q.topic;$("questionText").textContent=q.title;$("visual").innerHTML="";$("feedback").className="feedback hidden";$("nextBtn").disabled=true;$("nextBtn").textContent=index===questions.length-1?"Xem kết quả ✓":"Câu tiếp theo →";$("answers").innerHTML=q.opts.map((v,i)=>'<button class="answer" data-i="'+i+'"><span class="letter">'+ "ABC"[i]+'</span><span class="choice-art">'+optionContent(q,i)+'</span></button>').join("");document.querySelectorAll(".answer").forEach(b=>b.onclick=()=>selectAnswer(Number(b.dataset.i)));renderDots();}
function renderDots(){$("dots").innerHTML=questions.map((q,i)=>'<span class="dot '+(completed[i]===true?"done":completed[i]===false?"missed":i===index?"active":"")+'">'+(i+1)+'</span>').join("");}
function selectAnswer(i){if(chosen!==null)return;chosen=i;const q=questions[index],good=i===q.correct;completed[index]=good;if(good)score++;document.querySelectorAll(".answer").forEach((b,j)=>{b.disabled=true;if(j===q.correct)b.classList.add("correct");if(j===i&&!good)b.classList.add("wrong");});$("score").textContent=score;$("feedback").className="feedback "+(good?"good":"bad");$("feedback").textContent=(good?"🎉 Chính xác! ":"💡 Chưa đúng. ")+q.why;$("nextBtn").disabled=false;renderDots();}
function finish(){$("quiz").classList.add("hidden");$("result").classList.remove("hidden");const pct=Math.round(score/questions.length*100);$("finalScore").textContent=score+"/"+questions.length;$("percent").textContent=pct+"%";$("stars").textContent=score>=22?"⭐⭐⭐":score>=16?"⭐⭐☆":"⭐☆☆";$("resultTitle").textContent=score>=22?"Xuất sắc!":score>=16?"Làm tốt lắm!":"Cố gắng thêm nhé!";$("resultText").textContent="Bạn đã trả lời đúng "+score+" trên "+questions.length+" câu.";$("review").innerHTML=questions.map((q,i)=>'<div class="review-row"><span>Câu '+(i+1)+': '+q.title+'</span><b>'+(completed[i]?"✓ Đúng":"✗ Chưa đúng")+'</b></div>').join("");}
function initWorksheet(){
  const bind=(id,event,handler)=>{const el=document.getElementById(id);if(el)el.addEventListener(event,handler);else console.warn("[ToanXinhDep] Thiếu phần tử #"+id);};
  bind("startBtn","click",()=>{const welcome=document.getElementById("welcome"),quiz=document.getElementById("quiz"),result=document.getElementById("result");if(!welcome||!quiz||!result)return;welcome.classList.add("hidden");result.classList.add("hidden");quiz.classList.remove("hidden");index=0;score=0;completed=[];const scoreEl=document.getElementById("score");if(scoreEl)scoreEl.textContent="0";render();});
  bind("nextBtn","click",()=>{if(chosen===null)return;if(index===questions.length-1)finish();else{index++;render();}});
  bind("quitBtn","click",()=>{if(window.confirm("Thoát bài và quay lại trang đầu?")){const quiz=document.getElementById("quiz"),welcome=document.getElementById("welcome");if(quiz&&welcome){quiz.classList.add("hidden");welcome.classList.remove("hidden");}}});
  bind("retryBtn","click",()=>{const result=document.getElementById("result"),welcome=document.getElementById("welcome");if(result&&welcome){result.classList.add("hidden");welcome.classList.remove("hidden");}});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initWorksheet,{once:true});else initWorksheet();
