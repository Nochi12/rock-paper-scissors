function getComputerChoice()
{
    let random = Math.floor(Math.random() * 3 ) + 1;

  if(random ===  1){
    return "Rock";
  }else if ( random === 2){
    return "Paper"
  }else(random === 3)
  {
    return "Scissor"
  }
}

console.log(getComputerChoice())


function getHumanChoice()
{
    let humanChoice = prompt(" Enter Rock, Paper or Scissors", " ")
    return humanChoice;
}

console.log(getHumanChoice())