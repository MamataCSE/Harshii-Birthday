// Change this date to Harshii's actual birthday (YYYY-MM-DD).
const BIRTHDAY_DATE = "2026-12-09";

const questions = [
  {emoji:"🤣",category:"THE ROOM PARTNER MYSTERY",title:"The Room Partner Mystery",question:"Who sees your face every day without paying a subscription?",hint:"Same room, unlimited daily episodes!",answers:["spoorthi"],message:"Spoorthi gets unlimited access to your daily drama for FREE! 😂"},
  {emoji:"🍟",category:"THE FOOD MYSTERY",title:"The Food Mystery",question:"Who is most likely to steal your food?",hint:"Think of your partner in all food crimes!",answers:["spoorthi"],message:"Food security has officially left the chat! 🍕"},
  {emoji:"🤖",category:"THE AI MYSTERY",title:"The AI Friend Mystery",question:"Who is your always-available AI friend for random questions?",hint:"You are chatting with it right now!",answers:["chatgpt"],message:"Correct! ChatGPT is always ready for another question. 🤖"},
  {emoji:"🏏",category:"THE CRICKET MYSTERY",title:"The Jersey Mystery",question:"Which cricketer is famous for wearing jersey number 18?",hint:"King of cricket fans!",answers:["virat kohli","kohli"],message:"Virat Kohli! Number 18 fans, assemble! 🏏"},
  {emoji:"⏰",category:"THE MORNING MYSTERY",title:"The Morning Mystery",question:"Who is your biggest enemy every morning?",hint:"It makes noise when you want five more minutes.",answers:["alarm","alarm clock"],message:"The alarm clock wins the award for most annoying morning guest! 😂"},
  {emoji:"📱",category:"THE PHONE MYSTERY",title:"The First-Look Mystery",question:"What is the first thing many people check after waking up?",hint:"It is probably beside your pillow.",answers:["phone","mobile","mobile phone"],message:"The phone gets the first hello of the day! 📱"},
  {emoji:"🎭",category:"THE DRAMA MYSTERY",title:"The Drama Mystery",question:"Who is the room's official drama queen?",hint:"Your room partner might know!",answers:["spoorthi"],message:"Spoorthi wins the drama crown! 👑"},
  {emoji:"🪞",category:"THE COPY MYSTERY",title:"The Copy Mystery",question:"Who copies your every move but never speaks?",hint:"Look at the person looking back at you.",answers:["mirror"],message:"Your mirror is the silent copycat! 🪞"},
  {emoji:"🍔",category:"THE HUNGER MYSTERY",title:"The Hunger Mystery",question:"What is the one thing you need most when you are hungry?",hint:"You can eat it!",answers:["food"],message:"Correct! Food fixes many problems. 🍔"},
  {emoji:"🎂",category:"THE FINAL MYSTERY",title:"The Final Surprise",question:"What makes a birthday celebration extra special?",hint:"A sweet treat with candles!",answers:["cake","birthday cake","surprise","birthday surprise"],message:"A birthday cake and a big surprise for Harshii! 🎂"}
];

let current = 0;
let stars = 0;
const completed = new Set();
const $ = id => document.getElementById(id);

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
}
function updateMap() {
  $("starsCount").textContent = stars;
  $("quizStars").textContent = `⭐ ${stars}`;
  $("mapProgress").style.width = `${completed.size * 10}%`;
  $("mapProgressText").textContent = `${completed.size} of 10 mysteries solved`;
  $("mapGrid").innerHTML = "";
  questions.forEach((q,i) => {
    const btn = document.createElement("button");
    btn.className = `map-node ${completed.has(i) ? "done" : ""}`;
    btn.disabled = i > 0 && !completed.has(i-1) && !completed.has(i);
    btn.innerHTML = `${completed.has(i) ? "⭐" : "🔒"}<span>Level ${i+1}</span>`;
    if (i === 0 || completed.has(i-1) || completed.has(i)) {
      btn.disabled = false;
      btn.addEventListener("click", () => openQuestion(i));
    }
    $("mapGrid").appendChild(btn);
  });
}
function openQuestion(index) {
  current = index;
  const q = questions[current];
  $("quizLevel").textContent = `MYSTERY ${current+1} OF 10`;
  $("questionEmoji").textContent = q.emoji;
  $("questionCategory").textContent = q.category;
  $("questionTitle").textContent = q.title;
  $("questionText").textContent = q.question;
  $("answerInput").value = "";
  $("answerFeedback").textContent = "";
  $("hintText").textContent = "";
  $("hintText").classList.add("hidden");
  $("answerReward").classList.toggle("hidden", !completed.has(current));
  $("submitAnswer").classList.toggle("hidden", completed.has(current));
  $("hintButton").classList.toggle("hidden", completed.has(current));
  if (completed.has(current)) $("rewardMessage").textContent = q.message;
  updateMap();
  showScreen("quiz");
}
$("startButton").addEventListener("click", () => showScreen("intro"));
$("introNext").addEventListener("click", () => { updateMap(); showScreen("map"); });
$("quizBack").addEventListener("click", () => { updateMap(); showScreen("map"); });
$("hintButton").addEventListener("click", () => {
  $("hintText").textContent = `💡 Hint: ${questions[current].hint}`;
  $("hintText").classList.remove("hidden");
});
function checkAnswer() {
  const answer = $("answerInput").value.trim().toLowerCase().replace(/[.!?]/g,"");
  if (!answer) { $("answerFeedback").textContent = "Type an answer first 😊"; return; }
  const correct = questions[current].answers.some(a => a === answer);
  if (!correct) { $("answerFeedback").textContent = "Not quite! Try again, or use a hint. 💭"; return; }
  if (!completed.has(current)) { completed.add(current); stars++; }
  $("answerFeedback").textContent = "";
  $("answerReward").classList.remove("hidden");
  $("submitAnswer").classList.add("hidden");
  $("hintButton").classList.add("hidden");
  $("rewardMessage").textContent = questions[current].message;
  $("nextQuestion").textContent = completed.size === 10 ? "Read your birthday letter 💌" : "Back to the map →";
  updateMap();
}
$("submitAnswer").addEventListener("click", checkAnswer);
$("answerInput").addEventListener("keydown", e => { if(e.key === "Enter") checkAnswer(); });
$("nextQuestion").addEventListener("click", () => {
  if (completed.size === 10) showScreen("letter");
  else { updateMap(); showScreen("map"); }
});
$("letterNext").addEventListener("click", () => { updateCountdown(); showScreen("countdown"); });
function updateCountdown() {
  const target = new Date(`${BIRTHDAY_DATE}T00:00:00`);
  const now = new Date();
  let diff = Math.max(0, target - now);
  const day = Math.floor(diff / 86400000); diff %= 86400000;
  const hour = Math.floor(diff / 3600000); diff %= 3600000;
  const minute = Math.floor(diff / 60000); diff %= 60000;
  const second = Math.floor(diff / 1000);
  $("days").textContent = String(day).padStart(2,"0");
  $("hours").textContent = String(hour).padStart(2,"0");
  $("minutes").textContent = String(minute).padStart(2,"0");
  $("seconds").textContent = String(second).padStart(2,"0");
}
setInterval(updateCountdown,1000);
$("countdownNext").addEventListener("click", () => showScreen("gift"));
$("giftButton").addEventListener("click", () => {
  $("giftMessage").textContent = "🎉 Surprise, Harshii! Wishing you endless happiness, good health, wonderful friendships and success in everything you try. Keep smiling and shining!";
  $("giftButton").textContent = "💝";
  $("giftNext").classList.remove("hidden");
  launchConfetti();
});
$("giftNext").addEventListener("click", () => { showScreen("final"); launchConfetti(); });
$("celebrateButton").addEventListener("click", launchConfetti);
function launchConfetti() {
  const area = $("confetti");
  area.innerHTML = "";
  const symbols = ["✦","●","✧","♥"];
  for(let i=0;i<90;i++){
    const piece=document.createElement("span");
    piece.className="confetti-piece";
    piece.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    piece.style.left=`${Math.random()*100}%`;
    piece.style.animationDelay=`${Math.random()*1.8}s`;
    piece.style.color=["#ffd889","#ff9ecb","#b8c7ff","#ffffff"][i%4];
    piece.style.fontSize=`${8+Math.random()*12}px`;
    area.appendChild(piece);
  }
  setTimeout(()=>area.innerHTML="",5500);
}
updateCountdown();
updateMap();
