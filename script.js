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
    let Choice = prompt(" Enter Rock, Paper or Scissor", " ");
    let Choices = Choice.toLowerCase();
     if(Choices  === "rock" || Choices === "paper" || Choices  === "scissor"){
        return Choices;
    }else {
        console.log("Invalid valid input = rock paper scissor");      
    }
    
} 


let humanScore = 0;
let computerScore= 0;

function playGame()
{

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

console.log("Human : " ,humanSelection);
console.log("Computer : " ,computerSelection);

playRound(humanSelection, computerSelection);

console.log("Human Score : ", humanScore)
console.log("Computer Score : ", computerScore)
}

playGame()
playGame()
playGame()
playGame()
playGame()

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