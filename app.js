const questions=[
{topic:"SỐ HỌC",title:"Số năm trăm bốn mươi hai được viết là:",opts:["524","542","544"],correct:1,why:"500 + 40 + 2 = 542."},
{topic:"SỐ HỌC",title:"Số gồm 8 trăm, 7 chục và 6 đơn vị là:",opts:["870","876","874"],correct:1,why:"800 + 70 + 6 = 876."},
{topic:"SỐ HỌC",title:"Số liền sau của 699 là:",opts:["698","700","701"],correct:1,why:"Số liền sau của 699 là 700."},
{topic:"SỐ HỌC",title:"Trong số 583, chữ số 8 có giá trị là:",opts:["8","80","800"],correct:1,why:"Chữ số 8 ở hàng chục nên có giá trị 80."},
{topic:"PHÂN SỐ",title:"Hình nào có đúng 1/4 số ô vuông được tô màu?",kind:"fraction",opts:["Hình 1","Hình 2","Hình 3"],correct:2,why:"Hình 3 có 1 trong 4 ô bằng nhau được tô màu."},
{topic:"PHÂN SỐ",title:"Hình nào khoanh đúng 1/2 số quả dâu tây?",kind:"berries",opts:["Hình 1","Hình 2","Hình 3"],correct:1,why:"Hình 2 khoanh 4 trong 8 quả dâu tây."},
{topic:"PHÉP NHÂN",title:"7 gấp lên 7 lần được bao nhiêu?",opts:["12","32","49"],correct:2,why:"7 × 7 = 49."},
{topic:"PHÉP NHÂN",title:"Tính: 8 × 6 =",opts:["42","48","56"],correct:1,why:"8 × 6 = 48."},
{topic:"PHÉP NHÂN",title:"Tính: 9 × 4 =",opts:["32","36","45"],correct:1,why:"9 × 4 = 36."},
{topic:"PHÉP CHIA",title:"Điền số thích hợp: □ : 5 = 7",opts:["35","40","50"],correct:0,why:"7 × 5 = 35."},
{topic:"PHÉP CHIA",title:"Tính: 63 : 9 =",opts:["6","7","8"],correct:1,why:"63 : 9 = 7."},
{topic:"PHÉP CHIA",title:"Tính: 48 : 6 =",opts:["6","7","8"],correct:2,why:"48 : 6 = 8."},
{topic:"PHÉP TÍNH",title:"125 + 234 bằng:",opts:["349","359","369"],correct:1,why:"125 + 234 = 359."},
{topic:"PHÉP TÍNH",title:"500 − 175 bằng:",opts:["325","335","375"],correct:0,why:"500 − 175 = 325."},
{topic:"PHÉP TÍNH",title:"230 + 140 bằng:",opts:["360","370","380"],correct:1,why:"230 + 140 = 370."},
{topic:"HÌNH HỌC",title:"Hình nào có 2 trong 4 phần bằng nhau được tô màu?",kind:"halves",opts:["Hình 1","Hình 2","Hình 3"],correct:1,why:"Hình 2 có 2/4 phần được tô màu."},
{topic:"HÌNH HỌC",title:"Hình nào là hình tròn có tâm O?",kind:"circles",opts:["Hình 1","Hình 2","Hình 3"],correct:0,why:"Hình 1 là hình tròn có điểm O ở chính giữa."},
{topic:"HÌNH HỌC",title:"Đường kính bằng mấy lần bán kính?",opts:["1 lần","2 lần","3 lần"],correct:1,why:"Đường kính bằng 2 lần bán kính."},
{topic:"ĐẠI LƯỢNG",title:"1 m bằng bao nhiêu xăng-ti-mét?",opts:["10 cm","100 cm","1000 cm"],correct:1,why:"1 m = 100 cm."},
{topic:"ĐẠI LƯỢNG",title:"2 giờ bằng bao nhiêu phút?",opts:["60 phút","100 phút","120 phút"],correct:2,why:"2 × 60 = 120 phút."},
{topic:"TOÁN CÓ LỜI VĂN",title:"24 chiếc kẹo chia đều cho 4 bạn. Mỗi bạn được?",opts:["5 chiếc","6 chiếc","8 chiếc"],correct:1,why:"24 : 4 = 6 chiếc."},
{topic:"TOÁN CÓ LỜI VĂN",title:"Mỗi hộp có 6 bút chì. 5 hộp có tất cả?",opts:["11","30","35"],correct:1,why:"6 × 5 = 30 bút chì."},
{topic:"SO SÁNH",title:"Điền dấu thích hợp: 345 □ 354",opts:[" > "," < "," = "],correct:1,why:"345 nhỏ hơn 354 nên điền dấu <."},
{topic:"TÌM X",title:"x × 6 = 42. Giá trị của x là:",opts:["6","7","8"],correct:1,why:"x = 42 : 6 = 7."}
];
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
