const rollBtn = document.getElementById("roll-btn");
const score = document.getElementById("score");

function rollDice () {
    let result = Math.floor(Math.random() * 6) + 1;
    
    if(isPlusOneActive === true) {
        score.textContent = result + 1;
    } else {
        score.textContent = result;
    }
}

rollBtn.addEventListener("click", rollDice);

const modifierBtn = document.getElementById("hit-modifier-btn");
let isPlusOneActive = false;

modifierBtn.addEventListener("click", () => {
    isPlusOneActive = !isPlusOneActive;
    modifierBtn.classList.toggle("active");
});
