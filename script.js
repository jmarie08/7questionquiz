// let q1= document.querySelector(".q1");
// let q1Answer = document.querySelector(".q1Answer");
// let q2Answer = document.querySelector(".q2Answer");
// let q3Answer = document.querySelector(".q3Answer");
// let q4Answer = document.querySelector(".q4Answer");
// let q5Answer = document.querySelector(".q5Answer");
// let q6Answer = document.querySelector(".q6Answer");
// let q7Answer = document.querySelector(".q7Answer");
let btn = document.querySelector(".btn");
let score= 0;

function q1() {
    let answer = document.querySelector('input[name="q1"]:checked');
if (answer && answer.value === "a") {
    score = score + 1;
}
}

function q2() {
    let answer = document.querySelector('input[name="q2"]:checked');
if (answer && answer.value === "a") {
    score = score + 1;
}
}

function q3() {
    let answer = document.querySelector('input[name="q3"]:checked');
if (answer && answer.value === "a") {
    score = score + 1;
}
}

function q4() {
    let answer = document.querySelector('input[name="q4"]:checked');
if (answer && answer.value === "a") {
    score = score + 1;
}
}

function q5() {
    let answer = document.querySelector(".q5Answer");
if (answer && answer.value === "1") {
    score = score + 1;
}
}
function q6() {
    let answer = document.querySelector(".q6Answer");
if (answer && answer.value === "Constance Billard") {
    score = score + 1;
}
}

function q7() {
    let answer = document.querySelector(".q7Answer");
if (answer && answer.value === "#0000ff") {
    score = score + 1;
}
}


btn.addEventListener('click', function() {
	score = 0;
    q1();
    q2();
    q3();
    q4();
    q5();
    q6();
    q7();
    
    
    console.log(score);
    document.querySelector(".score").innerHTML = "Your score is: " + score;
});

