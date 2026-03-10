let randomNumber;
let chances;
let difficulty;

function setDifficulty(level){

difficulty = level;
randomNumber = Math.floor(Math.random()*100)+1;

document.getElementById("gameArea").style.display="block";
document.getElementById("message").innerText="";

if(level==="easy"){
chances = Infinity;
document.getElementById("chances").innerText="Unlimited guesses";
document.getElementById("hintBtn").style.display="none";
}

else if(level==="medium"){
chances = 7;
document.getElementById("chances").innerText="Chances left: "+chances;
document.getElementById("hintBtn").style.display="none";
}

else if(level==="hard"){
chances = 5;
document.getElementById("chances").innerText="Chances left: "+chances;
document.getElementById("hintBtn").style.display="inline-block";
}

}

function checkGuess(){

let guess = document.getElementById("guess").value;

if(guess == randomNumber){
document.getElementById("message").innerText="🎉 Correct! You won!";
return;
}

if(guess > randomNumber){
document.getElementById("message").innerText="Too high!";
}
else{
document.getElementById("message").innerText="Too low!";
}

if(chances !== Infinity){

chances--;

document.getElementById("chances").innerText="Chances left: "+chances;

if(chances <= 0){
document.getElementById("message").innerText="Game Over! Number was "+randomNumber;
}

}

}

function getHint(){

if(chances <= 1){
document.getElementById("message").innerText="Not enough chances for hint!";
return;
}

chances--;

if(randomNumber % 2 === 0){
document.getElementById("message").innerText="Hint: Number is EVEN";
}
else{
document.getElementById("message").innerText="Hint: Number is ODD";
}

document.getElementById("chances").innerText="Chances left: "+chances;

}

function restartGame(){

document.getElementById("guess").value="";
document.getElementById("message").innerText="";
document.getElementById("gameArea").style.display="none";

}