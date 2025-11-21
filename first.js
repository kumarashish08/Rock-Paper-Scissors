let userScore = 0;
let compScore = 0;
let totalRounds = 0;
let drawScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const reset = document.querySelector("#reset");
const tRounds = document.querySelector("#totalRounds");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const drawScorePara = document.querySelector("#draw-score");

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id")
        playGames(userChoice); 
        totalRounds++;
        tRounds.innerText = totalRounds;
    })
})

const playGames = (userChoice) => {
    const compChoice = genCompChoice();

    if(userChoice === compChoice){
        drawGame();
        drawScore++;
        drawScorePara.innerText = drawScore;
    } else {
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true ;
        }else if(userChoice === "paper"){
            userWin = compChoice === "rock" ? true : false;
        }else{
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin , userChoice, compChoice);
    }
}

const genCompChoice =() => {
    const options = ["rock","paper","scissors"]
    const randomIdx = Math.floor(Math.random()*3);
    return options[randomIdx];
}

const drawGame =() =>{
    msg.innerText = "GAME IS DRAW! Play again";
    msg.style.backgroundColor = "#081b31";
}

const showWinner =(userWin,userChoice,compChoice) =>{
    if(userWin){
        userScore++ ;
        userScorePara.innerText = userScore;
        msg.innerText = `YOU WIN! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `YOU LOST! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};

const resetbutton = () => {
    userScore = 0;
    compScore = 0;
    drawScore = 0;
    totalRounds = 0;
    userScorePara.innerText = userScore;
    compScorePara.innerText = compScore;
    tRounds.innerText = totalRounds;
    drawScorePara.innerText = drawScore;
    msg.innerText = "WELCOME! Play your move";
    msg.style.backgroundColor = "#0faeae"
}

reset.addEventListener(("click") , () => {
    resetbutton();
})




