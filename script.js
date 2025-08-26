let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userS = document.querySelector("#user-score");
let compS = document.querySelector("#comp-score");

const getComputerChoice = ()=>{
        const compChoices = ["rock", "paper", "scissor"];
        let idx = Math.floor(Math.random()*3);
        console.log("comp choice:",compChoices[idx]);
        return compChoices[idx];
}
const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        console.log("You win");
        userScore++;
        userS.innerText = userScore;
        msg.innerText = `you win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        console.log("you lose");
        compScore++;
        compS.innerText = compScore;
        msg.innerText = `you lose! your ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice)=>{
    console.log("Your choice:",userChoice);

    const compChoice = getComputerChoice();
    if(compChoice == userChoice){
        console.log("Game is draw.");
        msg.innerText = "Game is draw.";
        msg.style.backgroundColor = "black";
        
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        }else if(userChoice == "paper"){
            userWin = compChoice === "scissor" ? false : true;
        }else{
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})