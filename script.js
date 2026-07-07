// Choices available
// ===============================
// Rock Paper Scissors Ultimate
// ===============================

const playerChoice = document.getElementById("playerChoice");
const computerChoice = document.getElementById("computerChoice");
const result = document.getElementById("result");
const thinking = document.getElementById("thinking");

const wins = document.getElementById("wins");
const losses = document.getElementById("losses");
const draws = document.getElementById("draws");
const percentage = document.getElementById("percentage");

const playerLives = document.getElementById("playerLives");
const computerLives = document.getElementById("computerLives");

const streak = document.getElementById("streak");
const bestScore = document.getElementById("bestScore");
const achievement = document.getElementById("achievement");

const difficulty = document.getElementById("difficulty");

const newGame = document.getElementById("newGame");
const reset = document.getElementById("reset");

let win = 0;
let lose = 0;
let draw = 0;

let currentStreak = 0;

let playerLife = 5;
let computerLife = 5;

let best =
localStorage.getItem("bestScore") || 0;

bestScore.textContent = best;

const choices = [
"rock",
"paper",
"scissors"
];

const icons = {

rock:"✊",

paper:"✋",

scissors:"✌️"

};

// ===============================
// Play Game
// ===============================

function playGame(player){

if(playerLife==0 || computerLife==0){

return;

}

thinking.innerHTML="🤖 Computer is thinking...";

playerChoice.textContent="❔";

computerChoice.textContent="❔";

setTimeout(function(){

let computer=getComputerChoice(player);

playerChoice.textContent=icons[player];

computerChoice.textContent=icons[computer];

checkWinner(player,computer);

},1000);

}
// ===============================
// Computer AI
// ===============================

function getComputerChoice(player){

    const level = difficulty.value;

    // Easy -> Completely Random
    if(level === "easy"){

        return choices[Math.floor(Math.random()*3)];

    }

    // Medium -> 70% Random, 30% Smart
    if(level === "medium"){

        if(Math.random() < 0.7){

            return choices[Math.floor(Math.random()*3)];

        }

    }

    // Hard -> Counter player's move
    if(player === "rock") return "paper";

    if(player === "paper") return "scissors";

    return "rock";

}

// ===============================
// Decide Winner
// ===============================

function checkWinner(player,computer){

    thinking.innerHTML="";

    result.classList.remove("win");
    result.classList.remove("lose");
    result.classList.remove("draw");

    // Draw
    if(player===computer){

        draw++;

        draws.textContent=draw;

        result.innerHTML="🤝 It's a Draw!";

        result.classList.add("draw");

        updatePercentage();

        return;

    }

    // Player Wins
    if(

        (player==="rock" && computer==="scissors") ||

        (player==="paper" && computer==="rock") ||

        (player==="scissors" && computer==="paper")

    ){

        win++;

        currentStreak++;

        computerLife--;

        wins.textContent=win;

        streak.textContent=currentStreak;

        result.innerHTML="🎉 You Win!";

        result.classList.add("win");

    }

    // Computer Wins
    else{

        lose++;

        currentStreak=0;

        playerLife--;

        losses.textContent=lose;

        streak.textContent=currentStreak;

        result.innerHTML="💻 Computer Wins!";

        result.classList.add("lose");

    }

    updateLives();

    updatePercentage();

    updateBestScore();

    unlockAchievement();

    gameOver();

}

// ===============================
// Lives
// ===============================

function updateLives(){

    playerLives.innerHTML="❤️".repeat(playerLife);

    computerLives.innerHTML="❤️".repeat(computerLife);

}

// ===============================
// Win Percentage
// ===============================

function updatePercentage(){

    let total = win + lose + draw;

    if(total===0){

        percentage.innerHTML="0%";

        return;

    }

    let percent = Math.round((win/total)*100);

    percentage.innerHTML=percent+"%";

}

// ===============================
// Best Score
// ===============================

function updateBestScore(){

    if(win>best){

        best=win;

        bestScore.innerHTML=best;

        localStorage.setItem("bestScore",best);

    }

}

// ===============================
// Achievement
// ===============================

function unlockAchievement(){

    if(win>=5){

        achievement.innerHTML="🏆 Champion Unlocked!";

    }

    if(win>=10){

        achievement.innerHTML="👑 Grand Master!";

    }

    if(win>=15){

        achievement.innerHTML="🔥 Legendary Player!";

    }

}

// ===============================
// Game Over
// ===============================

function gameOver(){

    if(playerLife===0){

        result.innerHTML="💀 GAME OVER";

    }

    if(computerLife===0){

        result.innerHTML="🏆 YOU WON THE MATCH";

    }

}

// ===============================
// New Game
// ===============================

newGame.addEventListener("click",function(){

    playerLife=5;

    computerLife=5;

    currentStreak=0;

    streak.innerHTML=0;

    playerChoice.innerHTML="❔";

    computerChoice.innerHTML="❔";

    thinking.innerHTML="Choose your move...";

    result.innerHTML="Ready to Play";

    updateLives();

});

// ===============================
// Reset Everything
// ===============================

reset.addEventListener("click",function(){

    win=0;

    lose=0;

    draw=0;

    currentStreak=0;

    playerLife=5;

    computerLife=5;

    wins.innerHTML=0;

    losses.innerHTML=0;

    draws.innerHTML=0;

    streak.innerHTML=0;

    percentage.innerHTML="0%";

    achievement.innerHTML="🏅 Achievement Locked";

    playerChoice.innerHTML="❔";

    computerChoice.innerHTML="❔";

    result.innerHTML="Ready to Play";

    thinking.innerHTML="Choose your move...";

    updateLives();

});