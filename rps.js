let choices = document.querySelectorAll(".choices");
let playerScore = document.querySelector("#playerScore");
let computerScore = document.querySelector("#computerScore");
let drawScore=document.querySelector("#drawScore");
let compoint=0;
let playerpoint=0;
let drawpoint=0;
const computersChoice = () => {
  const choiceList = ["Rock", "Paper", "Scissors"];
  const random = Math.floor(Math.random() * 3);
  return choiceList[random]
};
const resultTime=(playersChoice)=>{
    let comChoice=computersChoice()
    if(playersChoice===comChoice){
        drawpoint++
        drawScore.innerText=`${drawpoint}`
    }
    else if((playersChoice==="Rock"&& comChoice==="Scissors") || (playersChoice==="Scissors" && comChoice==="Paper") || (playersChoice==="Paper"&& comChoice==="Rock")){
        playerpoint++
        playerScore.innerText=`${playerpoint}`
    }
    else{
        compoint++
        computerScore.innerText=`${compoint}`
    }
     
}

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const playersChoice = choice.getAttribute("id");

    
 resultTime(playersChoice);

    
   
    
  });
});
