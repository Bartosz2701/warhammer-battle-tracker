const rollBtn = document.getElementById("roll-btn");
const score = document.getElementById("score");
const diceCountInput = document.getElementById("dice-count");
const diceSummary = document.getElementById("dice-summary");
const diceTray = document.getElementById("dice-tray");

const player1Nick = document.getElementById("player1-nick");
const player1Faction = document.getElementById("player1-faction");
const player2Nick = document.getElementById("player2-nick");
const player2Faction = document.getElementById("player2-faction");


// Roll Dice

function rollDice () {
    diceTray.innerHTML = "";
    let results = [];
    const count = Number(diceCountInput.value);

    for (let i = 0; i < count; i++) {
        let roll = Math.floor(Math.random() * 6) + 1;
       if(isPlusOneActive && roll > 1 && roll < 6) {
        roll++;
       }
        results.push(roll)
    }
    results.sort((a, b) => b - a);
    let totalScore = 0;
    let counts = {6: 0, 5: 0, 4: 0, 3: 0, 2: 0, 1: 0};

    results.forEach(roll => {
        totalScore += roll;
        counts[roll]++;

        const dice = document.createElement("div");
        dice.classList.add("dice");
        dice.textContent = roll;
        
        if (roll === 6) {
            dice.classList.add("crit")
        }
        if (roll === 1) {
            dice.classList.add("fail")
        }
        diceTray.appendChild(dice);
    });
    score.textContent = totalScore;
   
    diceSummary.innerHTML = `
    <span class="summary-badge crit">6: ${counts[6]}</span>
    <span class="summary-badge">5: ${counts[5]}</span>
    <span class="summary-badge">4: ${counts[4]}</span>
    <span class="summary-badge">3: ${counts[3]}</span>
    <span class="summary-badge">2: ${counts[2]}</span>
    <span class="summary-badge fail">1: ${counts[1]}</span>
`;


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
    player1Nick.value = "";
    player1Faction.value = "";
    player2Nick.value = "";
    player2Faction.value = "";
    diceTray.innerHTML = "";
    diceSummary.textContent = "";
    ["p1-vp", "p1-cp", "p2-vp", "p2-cp"].forEach(id => {
    document.getElementById(id).textContent = "0";
})
});