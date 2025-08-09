let gameResult=document.getElementById("game-result")
let guessButton=document.getElementById("check")
let randomNumber=Math.round(Math.random()*100)
let attempts=3
console.log(randomNumber);

guessButton.onclick=()=>{
    let userInputValue=parseInt(document.getElementById("user-input").value)
    
    if(attempts>1){
        --attempts
        if(userInputValue>randomNumber){
            gameResult.textContent="Guess is too high! Try again"
        }
        else if(userInputValue<randomNumber){
            gameResult.textContent="Guess is too low! Try again"
        }
        else if(userInputValue===randomNumber){
            gameResult.textContent="Congrats! Your guess is correct🎉"
        }
        else{
            gameResult.textContent="Please, enter a valid number"
        }
       
    }
    else if(attempts==1){
        --attempts
        if(userInputValue===randomNumber){
            gameResult.textContent="Congrats! Your guess is correct🎉"
        }
        else{
            gameResult.textContent="your chances are over! Number is : "+randomNumber
        }

    }
    else{
        gameResult.textContent="your chances are over! Number is : "+randomNumber
    }
}