function getComputerChoice(){
    let num = Math.floor(Math.random()*3);
    if(num == 0) return "rock"; else if(num == 1) return "paper"; else return "scissors";
}

function getHumanChoice(){
    let myWord = prompt("Enter word: ");
    return myWord.toLowerCase();
}

function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    for(let i = 0; i < 5; i++){
        playRound(getComputerChoice(), getHumanChoice());
    }

    function playRound(word, myWord){

        if(word == "rock"){
            if(myWord == "rock")
                console.log("Tie " + word + " " + myWord);
            else if(myWord == "scissors"){
                console.log("You Lose " + word + " " + myWord);
                computerScore++;
            }
            else{
                console.log("You Win " + word + " " + myWord);
                humanScore++;
            }
        }
        else if(word == "paper"){
            if(myWord == "paper")
                console.log("Tie " + word + " " + myWord);
            else if(myWord == "rock"){
                console.log("You Lose " + word + " " + myWord);
                computerScore++;
            }
            else{
                console.log("You Win " + word + " " + myWord);
                humanScore++;
            }
        }
        else{
            if(myWord == "scissors")
                console.log("Tie " + word + " " + myWord);
            else if(myWord == "paper"){
                console.log("You Lose " + word + " " + myWord);
                computerScore++;
            }
            else{
                console.log("You Win " + word + " " + myWord);
                humanScore++;
            }
        }
    }

    if(humanScore == computerScore)
        console.log("Match Tied!");
    else if(humanScore > computerScore)
        console.log("Human won!");
    else
        console.log("Computer won!");
}

playGame();