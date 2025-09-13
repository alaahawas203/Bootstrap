let word = "HANGMAN";
let attemptsAllowed = 3;
let attempts = attemptsAllowed;
let guessedWord = Array(word.length).fill("_");

let wordDiv = document.getElementById("word");
let messageDiv = document.getElementById("message");

function updateWord(){
    wordDiv.textContent = guessedWord.join(" ");
}

function handelGuess(letter, btn){
if (word.includes(letter)){
    for (let i = 0; i < word.length; i++){
       if (word[i] === letter){
        guessedWord[i] = letter; 
       }
    }
      updateWord();
      if (!guessedWord.includes("_")){
        messageDiv.textContent = "You Win";
        disableAllButtons();
      }
}else{attempts--;
        if (attempts === 0){
            messageDiv.textContent ="You Lose";
            disableAllButtons();
        }   
}
 btn.disabled = true;
}

function disableAllButtons(){
    document.querySelectorAll(".letter-btn").forEach(btn => btn.disabled =true);
}

 document.querySelectorAll(".letter-btn").forEach(button =>{
    button.addEventListener("click",()=>{
    handelGuess(button.textContent, button);
 });
});
 updateWord();