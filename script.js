const rockBtn = document.querySelector("#rockBtn");
const paperBtn = document.querySelector("#paperBtn");
const scissorsBtn = document.querySelector("#scissorsBtn");
const output = document.querySelector(".output");
const score = document.querySelector("#score");
let humanScore = 0;
let computerScore = 0;
score.textContent = `You : ${humanScore}   |   Computer : ${computerScore}`;

function getComputerChoice(){
    let num = Math.floor(Math.random()*3);
    if(num == 0) return "Rock"; else if(num == 1) return "Paper"; else return "Scissors";
}

function playRound(myWord){
    let word = getComputerChoice();
    let num = 0;
    if(word == "Rock"){
        if(myWord == "Scissors")
            num = 2;
        else if (myWord == "Paper")
            num = 1;
    }
    else if(word == "Paper"){
        if(myWord == "Rock")
            num = 2;
        else if (myWord == "Scissors")
            num = 1;
    }
    else{
        if(myWord == "Paper")
            num = 2;
        else if(myWord == "Rock")
            num = 1;
    }
    const sentence = document.createElement("p");
    if(num == 1){
        sentence.textContent = `YOU WIN! ${myWord} beats ${word}`;
        humanScore++;
    }
    else if(num == 0)
        sentence.textContent = `TIE! Both chose ${word}`;
    else{
        sentence.textContent = `YOU LOSE! ${word} beats ${myWord}`;
        computerScore++;     
    }
    output.appendChild(sentence);
    score.textContent = `You : ${humanScore}   |   Computer : ${computerScore}`;

    if(humanScore >= 5 || computerScore >= 5) {
        const final = document.createElement("h2");
        final.textContent = humanScore >= 5 ? "YOU WON!" : "COMPUTER WON!";
        document.body.append(final);
        rockBtn.disabled = true;
        paperBtn.disabled = true;
        scissorsBtn.disabled = true;
    }
}

rockBtn.addEventListener("click", () => {playRound("Rock")});
paperBtn.addEventListener("click", () => {playRound("Paper")});
scissorsBtn.addEventListener("click", () => {playRound("Scissors")});