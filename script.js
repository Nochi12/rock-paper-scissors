let rockBtn = document.querySelector(".rockBtn");
let paperBtn = document.querySelector(".paperBtn");
let scissorBtn = document.querySelector(".scissorBtn");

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
 
});

paperBtn.addEventListener("click", () => {
   playRound("paper", getComputerChoice() )

});

scissorBtn.addEventListener("click", () => {
 playRound("scissor", getComputerChoice() )

})
}




function playRound(humanChoice, computerChoice)
{
  
    if(humanChoice === "rock" && computerChoice === "paper"){
        return ++computerScore , console.log("You lose! Paper beats Rock");

    }
    else if( humanChoice  === "paper" && computerChoice === "rock"){
        return ++humanScore , console.log("You Win! Paper beats Rock");

    }
    else if(humanChoice === "paper" &&  computerChoice === "scissor"){
        return ++computerScore, console.log("You Lose! Scissor beats Paper");

    }
    else if(humanChoice  === "scissor"  &&  computerChoice === "paper" ){
        return ++humanScore, console.log("You Win! Scissor beats Paper");
    }
    else if (humanChoice  ===  "scissor"  && computerChoice === "rock"){
        return  ++computerScore, console.log("You lose! Rock beats scissor") ;
    }
    else if(humanChoice  ===  "rock"  && computerChoice === "scissor"){
         return ++humanScore, console.log("You Win! Rock beats scissor") ;
    } else if (humanChoice ===  computerChoice)
    {
        return console.log("Its a Tie"); 

    }


}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);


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

