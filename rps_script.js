



let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector(".play");
const myScore=document.querySelector(".myScore");
const compuScore=document.querySelector(".compuScore");

const genCompChoice=() =>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];    
}
const drawGame=() =>{
    msg.innerText="Game is Drawn!"
    msg.style.backgroundColor="#fcad03";
}
const showWinner=(userWin) =>{
    if(userWin){
        msg.innerText="You Win!"
        userScore++;
        msg.style.backgroundColor="green";
        myScore.innerText=userScore;        
    }
    else{
        msg.innerText="You Lose!"
        compScore++;
        msg.style.backgroundColor="red";
        compuScore.innerText=compScore;
    }
}

const playGame=(userChoice) =>{
    console.log("User Choice: ",userChoice);
    const compChoice=genCompChoice();
    console.log("Computer Choice: ",compChoice);
    let userWin;

    if(userChoice==compChoice){
        drawGame();
        return;
    }
    else{
        userWin=true;
        if(userChoice=="rock"){
            if(compChoice=="paper"){
                userWin=false;
            }
            else if(compChoice=="scissors"){
                userWin=true;
            }
        }
        else if(userChoice=="paper"){
            if(compChoice=="rock"){
                userWin=true;
            }
            else if(userChoice=="scissors"){
                userWin=false;
            }
        }
        else if(userChoice=="scissors"){
            if(compChoice=="rock"){
                userWin=false;
            }
            else if(compChoice=="paper"){
                userWin=true;
            }
        }
    }
    showWinner(userWin);
}

choices.forEach((choice) =>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const choiceId=choice.getAttribute("id");
        playGame(choiceId);
        
    })
})