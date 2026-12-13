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

// Phase Counter

const phases =["Faza Dowodzenia", "Faza Ruchu", "Faza Strzelania", "Faza Szarży", "Faza Walki"];
let currentPhase = 0;
let currentTurn = 1;

// Next Phase Button
const nextPhase = document.getElementById("next-phase-btn");
const phaseDisplay = document.getElementById("phase-display");
const turnNumber = document.getElementById("turn-number");
const resetBtn = document.getElementById("reset-btn");

function nextPhaseBtn () {
  if (currentTurn === 5 && currentPhase === phases.length - 1) {
        return; // Koniec bitwy po 5 turze i ostatniej fazie
    }

    currentPhase++;

    if (currentPhase >= phases.length) {
        currentPhase = 0;
        currentTurn++;
    }

    phaseDisplay.textContent = phases[currentPhase];
    turnNumber.textContent = currentTurn;
    
}

nextPhase.addEventListener("click", nextPhaseBtn);

// Prevoius Phase Button

const previousPhase = document.getElementById("previous-phase-btn");

function previousPhaseBtn () {
    if (currentTurn === 1 && currentPhase === 0) {
        return
    }

    currentPhase--;

    if (currentPhase < 0) {
        currentTurn--;
        currentPhase = phases.length - 1;
    }

    phaseDisplay.textContent = phases[currentPhase];
    turnNumber.textContent = currentTurn;
}

previousPhase.addEventListener("click", previousPhaseBtn);

// Reset Button

resetBtn.addEventListener("click", () => {
    currentTurn = 1;
    turnNumber.textContent = currentTurn;
    currentPhase = 0;
    phaseDisplay.textContent = phases[0];
    isPlusOneActive = false;
    modifierBtn.classList.remove("active");
    score.textContent = "-";
    ["p1-vp", "p1-cp", "p2-vp", "p2-cp"].forEach(id => {
    document.getElementById(id).textContent = "0";
})
});