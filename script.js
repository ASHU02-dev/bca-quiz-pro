let quizQuestions=[];
let current=0;
let score=0;
let timer=20;
let interval;

function startQuiz(){

let name=document.getElementById("username").value;
let subject=document.getElementById("subject").value;
let level=document.getElementById("level").value;
let count=document.getElementById("count").value;

localStorage.setItem("name",name);
localStorage.setItem("subject",subject);
localStorage.setItem("level",level);
localStorage.setItem("count",count);

window.location="quiz.html";

}

function openLeaderboard(){

window.location="leaderboard.html";

}

if(window.location.pathname.includes("quiz.html")){

let subject=localStorage.getItem("subject");
let level=localStorage.getItem("level");
let count=localStorage.getItem("count");

quizQuestions=[...questions[subject][level]];

quizQuestions.sort(()=>Math.random()-0.5);

quizQuestions=quizQuestions.slice(0,count);

loadQuestion();
startTimer();

}

function loadQuestion(){

let q=quizQuestions[current];

document.getElementById("question").innerText=q.question;

let options="";

q.options.forEach((opt,i)=>{

options+=`<div class="option" onclick="selectAnswer(${i})">${opt}</div>`;

});

document.getElementById("options").innerHTML=options;

updateProgress();

}

function selectAnswer(i){

if(i===quizQuestions[current].answer){

score++;

}

}

function nextQuestion(){

current++;

if(current>=quizQuestions.length){

finishQuiz();
return;
}

timer=20;
loadQuestion();

}

function startTimer(){

interval=setInterval(()=>{

timer--;

let t=document.getElementById("timer");

if(t) t.innerText=timer;

if(timer<=0){

nextQuestion();

}

},1000);

}

function updateProgress(){

let percent=((current+1)/quizQuestions.length)*100;

document.getElementById("bar").style.width=percent+"%";

}

function finishQuiz(){

clearInterval(interval);

localStorage.setItem("score",score);

saveLeaderboard();

window.location="result.html";

}

function saveLeaderboard(){

let name=localStorage.getItem("name");

let board=JSON.parse(localStorage.getItem("leaderboard")||"[]");

board.push({name:name,score:score});

board.sort((a,b)=>b.score-a.score);

board=board.slice(0,5);

localStorage.setItem("leaderboard",JSON.stringify(board));

}