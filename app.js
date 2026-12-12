const rollBtn = document.getElementById("roll-btn");
const score = document.getElementById("score");


// Roll Dice

function rollDice () {
    let result = Math.floor(Math.random() * 6) + 1;
    
    if(isPlusOneActive === true) {
        score.textContent = result + 1;
    } else {
        score.textContent = result;
    }
}

rollBtn.addEventListener("click", rollDice);

// Modifier button

const modifierBtn = document.getElementById("hit-modifier-btn");
let isPlusOneActive = false;

modifierBtn.addEventListener("click", () => {
    isPlusOneActive = !isPlusOneActive;
    modifierBtn.classList.toggle("active");
});

// Points Change

const scoreBtns = document.querySelectorAll(".score-btn");

scoreBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const targetId = btn.dataset.target;
        const change = Number(btn.dataset.change);
        const counterEl = document.getElementById(targetId);
        const currentValue = Number(counterEl.textContent);

        if(currentValue + change < 0) {
            return
        }
        counterEl.textContent = currentValue + change;
    })
});