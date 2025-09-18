let guessInputEl = document.getElementById("guessInput");

console.log(guessInputEl);
let myBtnEl = document.getElementById("myBtn");
let msgEl = document.getElementById("msg");

let attepEl=document.getElementById("attep");
console.log(attepEl);




let randomNum = Math.ceil(Math.random() * 100);
console.log("Random Number:", randomNum);


let attempts = 0;
let maxAttempts = 5;


     function onGuessed() {
            
      let  userGuess = parseInt(document.getElementById('guessInput').value);
        attempts++;

        attepEl.textContent = `Attempts left: ${maxAttempts - attempts}`;
        
        
      if(userGuess < 1 || userGuess > 100 || isNaN(userGuess)){
            msgEl.textContent = "Please enter a number between 1 and 100";
            msgEl.style.color = "orange";
            attempts--;
        }


      else if(userGuess > randomNum){

            msgEl.textContent = "Your guess is too high!" ;
            msgEl.style.color = "red";
            
        }

        else if(userGuess < randomNum){
            msgEl.textContent = "Your guess is too low!";
            msgEl.style.color = "red";
        }
        else{
            msgEl.textContent = `🎉 Hurray! You win the game in ${attempts} attempt(s)!`;
            msgEl.style.color = "green";
             myBtnEl.disabled = true;
                guessInputEl.disabled = true;
                endGame();
    }


     if (attempts >= maxAttempts && userGuess !== randomNum) {
    msgEl.textContent = `❌ Game Over! The number was ${randomNum}`;
    msgEl.style.color = "black";
    myBtnEl.disabled = true; 
    guessInputEl.disabled = true;
    endGame();

     }

            guessInputEl.value = "";
              guessInputEl.focus();
              
};

function endGame() {
 //gameover = true
  myBtnEl.textContent = "Reset Game";
  myBtnEl.disabled= false;
  guessInputEl.disabled = true;
  myBtnEl.onclick = resetGame;
 
}


function resetGame() {
//gameover = false
  randomNum = Math.ceil(Math.random() * 100);
  console.log("New Random Number:", randomNum);
  attempts = 0;
  maxAttempts=5;
  



   attepEl.textContent = `Attempts left: ${maxAttempts - attempts}`;


  msgEl.textContent = "";
  guessInputEl.disabled = false;
  guessInputEl.value = "";
  guessInputEl.focus();
  myBtnEl.textContent = "Submit Guess";
  myBtnEl.onclick = onGuessed;
}

