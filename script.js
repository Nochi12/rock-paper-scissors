let rockBtn = document.querySelector(".rockBtn");
let paperBtn = document.querySelector(".paperBtn");
let scissorBtn = document.querySelector(".scissorBtn");
let resContainer = document.querySelector(".resContainer")
let result = document.querySelector(".result");
let H1 = document.querySelector(".H1");
let C1 = document.querySelector(".C1");
let humanScored = document.querySelector(".humanScore");
let computerScored = document.querySelector(".computerScore");
let winnerContainer = document.querySelector(".winnerContainer");
let winner = document.querySelector(".winner")
let humanScore = 0;
let computerScore= 0;

function getComputerChoice()
{
    let random= Math.floor(Math.random() * 3 ) + 1;

  if(random ===  1){
    return "rock";
  }else if ( random=== 2){
    return "paper";
  }else if(random === 3)
  {
    return "scissor";
  }
}

function getHumanChoice()
{
rockBtn.addEventListener("click", () => {
 playRound("rock", getComputerChoice() )
    playGame()
});

paperBtn.addEventListener("click", () => {
   playRound("paper", getComputerChoice() )
    playGame()
});

scissorBtn.addEventListener("click", () => {
 playRound("scissor", getComputerChoice() )
playGame()
})
}


function playRound(humanChoice, computerChoice)
{
  
    if(humanChoice === "rock" && computerChoice === "paper"){
        return ++computerScore , result.textContent = "You lose! Paper beats Rock"

    }
    else if( humanChoice  === "paper" && computerChoice === "rock"){
        return ++humanScore , result.textContent = "You Win! Paper beats Rock";

    }
    else if(humanChoice === "paper" &&  computerChoice === "scissor"){
        return ++computerScore, result.textContent = "You Lose! Scissor beats Paper";

    }
    else if(humanChoice  === "scissor"  &&  computerChoice === "paper" ){
        return ++humanScore, result.textContent = "You Win! Scissor beats Paper";
    }
    else if (humanChoice  ===  "scissor"  && computerChoice === "rock"){
        return  ++computerScore, result.textContent = "You lose! Rock beats scissor" ;
    }
    else if(humanChoice  ===  "rock"  && computerChoice === "scissor"){
         return ++humanScore, result.textContent = "You Win! Rock beats scissor" ;
    } else if (humanChoice ===  computerChoice)
    {
        return result.textContent = "Its a Tie"; 

    }


}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();


playRound(humanSelection, computerSelection);

resContainer.appendChild(result);


function playGame()

{
humanScored.textContent= humanScore;
H1.appendChild(humanScored);
computerScored.textContent = computerScore;
C1.appendChild(computerScored);

if(humanScore === 5)
{
   winner.textContent = "You Win!! Restart the page to Play again";
   winnerContainer.appendChild(winner)
   rockBtn.disabled = true;
   paperBtn.disabled = true;
   scissorBtn.disabled = true;
}else if(computerScore === 5)
{
    winner.textContent = "You loose Computer Win! Restart the page to Play again";
    winnerContainer.appendChild(winner)
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorBtn.disabled = true;
}

}

/*
for(let i = 0; i < 5; i++)
{
    playGame()
}

if(humanScore < computerScore )
{
    console.log("Computer Wins")
}else if (humanScore > computerScore)
{
    console.log("Human Wins")
}else if ( humanScore === computerScore )
{
    console.log("Its A Tie");
}
*/

