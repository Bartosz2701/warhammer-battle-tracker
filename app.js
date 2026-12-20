const rollBtn = document.getElementById("roll-btn");
const score = document.getElementById("score");
const diceCountInput = document.getElementById("dice-count");
const diceSummary = document.getElementById("dice-summary");
const diceTray = document.getElementById("dice-tray");

const player1Nick = document.getElementById("player1-nick");
const player1Faction = document.getElementById("player1-faction");
const player2Nick = document.getElementById("player2-nick");
const player2Faction = document.getElementById("player2-faction");


// ROLL DICE

function secureRollDice(sides = 6) {
    const array = new Uint32Array(1);
    const maxValid = Math.floor(0xFFFFFFFF / sides) * sides;
    let randomValue;

    do {
        crypto.getRandomValues(array);
        randomValue = array[0];
    } while (randomValue >= maxValid);

    return (randomValue % sides) + 1;
}

function rollDice () {
    diceTray.innerHTML = "";
    let results = [];
    const count = Number(diceCountInput.value);

    for (let i = 0; i < count; i++) {
        let roll = secureRollDice(6);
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

// MODIFER BUTTON

const modifierBtn = document.getElementById("hit-modifier-btn");
let isPlusOneActive = false;

modifierBtn.addEventListener("click", () => {
    isPlusOneActive = !isPlusOneActive;
    modifierBtn.classList.toggle("active");
});

// POINTS CHANGE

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
       addLogEntry(`Zmiana punktów (${targetId}: ${change > 0 ? "+" : ""}${change})`);
    })
});

// PHASE COUNTER

const phases =["Faza Dowodzenia", "Faza Ruchu", "Faza Strzelania", "Faza Szarży", "Faza Walki"];
let currentPhase = 0;
let currentTurn = 1;

// NEXT PHASE BUTTON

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
 
    addLogEntry("Zmiana fazy bitwy");
}

nextPhase.addEventListener("click", nextPhaseBtn);

// PREVIOUS PHASE BUTTON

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

    addLogEntry("Zmiana fazy bitwy");
}

previousPhase.addEventListener("click", previousPhaseBtn);

// RESET BUTTON

resetBtn.addEventListener("click", () => {
    localStorage.removeItem("battleTrack");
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
    p1Units = [];
    p2Units = [];
    battleLog = [];
    renderBattleLog();
    renderP1Units();
    renderP2Units();
    clearInterval(clockInterval);
    activeClock = null;
    p1TimeLeft = 5400;
    p2TimeLeft = 5400;
    updateClockDisplay();
    ["p1-vp", "p1-cp", "p2-vp", "p2-cp"].forEach(id => {
    document.getElementById(id).textContent = "0";
})
});

// PLAYER 1 UNITS LIST

const p1UnitName = document.getElementById("p1-unit-name");
const p1UnitWounds = document.getElementById("p1-unit-wounds");
const p1UnitPoints = document.getElementById("p1-unit-points");
const p1UnitsList = document.getElementById("p1-units-list");

const p1ArmyPoints = document.getElementById("p1-army-points");
const p1AlivePoints = document.getElementById("p1-alive-points");


let p1Units = [];

document.getElementById("p1-units-form").addEventListener("submit", (event) => {
    event.preventDefault();
    
    const unitName = p1UnitName.value;
    const unitWounds = Number(p1UnitWounds.value);
    const unitPoints = Number(p1UnitPoints.value)
    
    const unit = {
        id: Date.now(),
        name: unitName,
        currentWounds: unitWounds,
        maxWounds: unitWounds, 
        points: unitPoints
    }
    
    p1Units.push(unit);
    
    p1UnitName.value = "";
    p1UnitWounds.value = "";
    p1UnitPoints.value = "";
    
    renderP1Units();
    addLogEntry(`Gracz 1 dodał jednostkę: ${unitName}`);
});

function renderP1Units () {
    p1UnitsList.innerHTML = "";

    let armySummary = 0;
    let armyAlive = 0;
    
    p1Units.forEach(unit => {
        const li = document.createElement("li");
        if (unit.currentWounds === 0) {
            li.classList.add("destroyed");
        }

        armySummary += unit.points;
        if(unit.currentWounds > 0) {
            armyAlive += unit.points;    
        }
        
        li.innerHTML = `
        <span><strong>${unit.name}</strong> (${unit.points})</span> 
        <div class="unit-hp-controls">
        <button class="hp-minus" data-id="${unit.id}">-</button>
        <span><strong>${unit.currentWounds}</strong>/${unit.maxWounds}</span>
        <button class="hp-plus" data-id="${unit.id}">+</button> 
        </div>
        <button class="delete-unit-btn" data-id="${unit.id}">🗑️</button>
        `;
        p1UnitsList.appendChild(li);
    });
    p1ArmyPoints.textContent = armySummary;
    p1AlivePoints.textContent = armyAlive;
}

p1UnitsList.addEventListener("click", (event) => {
    const clicked = event.target.closest("button");
    if (!clicked) return;
    
    const id = Number(clicked.dataset.id);
    if (clicked.classList.contains("hp-minus")) {
        const unit = p1Units.find(u => u.id === id)
        if (unit.currentWounds > 0) {
            unit.currentWounds--;
            if (unit.currentWounds === 0) {
                addLogEntry(`Jednostka gracza 1 została zniszczona: ${unit.name}`)
            }
        } 
    } else if (clicked.classList.contains("hp-plus")) {
        const unit = p1Units.find(u => u.id === id)
        if (unit.currentWounds < unit.maxWounds) {
            unit.currentWounds++;
        }
    } else if (clicked.classList.contains("delete-unit-btn")) {
        if(confirm("Usunąć jednostkę?")) {
            p1Units = p1Units.filter(u => u.id !== id)
        }
    }
    renderP1Units();
    saveGame();
});

// PLAYER 2 UNITS LIST

const p2UnitName = document.getElementById("p2-unit-name");
const p2UnitWounds = document.getElementById("p2-unit-wounds");
const p2UnitPoints = document.getElementById("p2-unit-points");
const p2UnitsList = document.getElementById("p2-units-list");

const p2ArmyPoints = document.getElementById("p2-army-points");
const p2AlivePoints = document.getElementById("p2-alive-points");

let p2Units = [];

document.getElementById("p2-units-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const unitName = p2UnitName.value;
    const unitWounds = Number(p2UnitWounds.value);
    const unitPoints = Number(p2UnitPoints.value)

    const unit = {
        id: Date.now(),
        name: unitName,
        currentWounds: unitWounds,
        maxWounds: unitWounds, 
        points: unitPoints
    }

    p2Units.push(unit);

    p2UnitName.value = "";
    p2UnitWounds.value = "";
    p2UnitPoints.value = "";

    renderP2Units();
    addLogEntry(`Gracz 2 dodał jednostkę: ${unitName}`);
});

function renderP2Units () {
    p2UnitsList.innerHTML = "";

    let armySummary = 0;
    let armyAlive = 0;

    p2Units.forEach(unit => {
        const li = document.createElement("li");
        if (unit.currentWounds === 0) {
            li.classList.add("destroyed");
        }

        armySummary += unit.points;
        if(unit.currentWounds > 0) {
            armyAlive += unit.points;    
        }

        li.innerHTML = `
        <span><strong>${unit.name}</strong> (${unit.points})</span> 
        <div class="unit-hp-controls">
        <button class="hp-minus" data-id="${unit.id}">-</button>
        <span><strong>${unit.currentWounds}</strong>/${unit.maxWounds}</span>
        <button class="hp-plus" data-id="${unit.id}">+</button> 
        </div>
        <button class="delete-unit-btn" data-id="${unit.id}">🗑️</button>
        `
        p2UnitsList.appendChild(li);
    });
    p2ArmyPoints.textContent = armySummary;
    p2AlivePoints.textContent = armyAlive;
}

p2UnitsList.addEventListener("click", (event) => {
    const clicked = event.target.closest("button");
    if (!clicked) return;

    const id = Number(clicked.dataset.id);
    if (clicked.classList.contains("hp-minus")) {
        const unit = p2Units.find(u => u.id === id)
        if (unit.currentWounds > 0) {
            unit.currentWounds--;
            if (unit.currentWounds === 0) {
                addLogEntry(`Jednostka gracza 2 została zniszczona: ${unit.name}`)
            }
        } 
    } else if (clicked.classList.contains("hp-plus")) {
        const unit = p2Units.find(u => u.id === id)
        if (unit.currentWounds < unit.maxWounds) {
            unit.currentWounds++;
        }
    } else if (clicked.classList.contains("delete-unit-btn")) {
        if(confirm("Usunąć jednostkę?")) {
            p2Units = p2Units.filter(u => u.id !== id)
        }
    }
    renderP2Units();
    saveGame();
});


// LOCAL STORAGE AND SAVE MESSAGE

[player1Nick, player1Faction, player2Nick, player2Faction].forEach(input => {
    input.addEventListener("input", saveGame)
});

const savedMsg = document.getElementById("save-status");

function saveGame () {
    const battleTrack = {
        p1Time: p1TimeLeft,
        p2Time: p2TimeLeft,
        turn: currentTurn,
        phase: currentPhase,
        p1Nick: player1Nick.value,
        p1Faction: player1Faction.value,
        p2Nick: player2Nick.value,
        p2Faction: player2Faction.value,
        p1Vp: document.getElementById("p1-vp").textContent,
        p1Cp: document.getElementById("p1-cp").textContent,
        p2Vp: document.getElementById("p2-vp").textContent,
        p2Cp: document.getElementById("p2-cp").textContent,
        p1Units: p1Units,
        p2Units: p2Units,
        battlelog: battleLog
    }

    savedMsg.classList.add("visible");
    setTimeout(() => {
        savedMsg.classList.remove("visible");
    }, 1500);
    localStorage.setItem("battleTrack", JSON.stringify(battleTrack));
}

function loadGame () {
    const raw = localStorage.getItem("battleTrack");

    if(!raw) {return};

    const state = JSON.parse(raw);

    currentTurn = state.turn;
    currentPhase = state.phase;
    turnNumber.textContent = currentTurn;
    phaseDisplay.textContent = phases[currentPhase];

    p1TimeLeft = state.p1Time ?? 5400;
    p2TimeLeft = state.p2Time ?? 5400;
    updateClockDisplay();

    player1Nick.value = state.p1Nick;
    player1Faction.value = state.p1Faction;
    player2Nick.value = state.p2Nick;
    player2Faction.value = state.p2Faction;
    p1Units = state.p1Units || [];
    p2Units = state.p2Units || [];

    document.getElementById("p1-vp").textContent = state.p1Vp;
    document.getElementById("p1-cp").textContent = state.p1Cp;
    document.getElementById("p2-vp").textContent = state.p2Vp;
    document.getElementById("p2-cp").textContent = state.p2Cp;

    battleLog = state.battlelog || [];

    renderBattleLog();
    renderP1Units();
    renderP2Units();
}


// CLOCK (CHESS STYLE)

let p1TimeLeft = 5400;
let p2TimeLeft = 5400;

let activeClock = null;
let clockInterval = null;

function formatTime (seconds) {
    let clockMinutes = Math.floor(seconds / 60);
    let clockSeconds = seconds % 60;

    let stringMinutes = String(clockMinutes);
    let stringSeconds = String(clockSeconds).padStart(2, "0");

    return `${stringMinutes}:${stringSeconds}`
}

function updateClockDisplay () {
    const p1Time = document.getElementById("p1-time");
    const p2Time = document.getElementById("p2-time");
    const p1Clock = document.getElementById("p1-clock");
    const p2Clock = document.getElementById("p2-clock");

    p1Time.textContent = formatTime(p1TimeLeft);
    p2Time.textContent = formatTime(p2TimeLeft);

    p1Clock.classList.toggle("active", activeClock === "p1");
    p2Clock.classList.toggle("active", activeClock === "p2"); 
    
    p1Clock.classList.toggle("time-up", p1TimeLeft === 0);
    p2Clock.classList.toggle("time-up", p2TimeLeft === 0);
}

const clockStartBtn = document.querySelectorAll(".clock-start-btn");

clockStartBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        activeClock = btn.dataset.player;
        clearInterval(clockInterval);
        updateClockDisplay();
        saveGame();

        clockInterval = setInterval(() => {
            if(activeClock === "p1") {
                p1TimeLeft--;
                if(p1TimeLeft === 0) {
                    clearInterval(clockInterval);
                }
            } else if (activeClock === "p2") {
                p2TimeLeft--;
                if(p2TimeLeft === 0) {
                    clearInterval(clockInterval);
                }
            }
            updateClockDisplay();
            
        }, 1000);
    })
});

const clockPauseBtn = document.querySelectorAll(".clock-pause-btn");

clockPauseBtn.forEach(btn => {
        btn.addEventListener("click", () => {
        clearInterval(clockInterval);
        activeClock = null;
        updateClockDisplay();
        saveGame();
    });
});
    

// BATTLE LOG

const battleLogList = document.getElementById("battle-log-list");
const clearLogBtn = document.getElementById("clear-log-btn");

let battleLog = [];

function renderBattleLog () {
   battleLogList.innerHTML = "";

    battleLog.forEach(element => {
        const li = document.createElement("li");
        li.textContent = element;
        battleLogList.appendChild(li);
        });
    
}

function addLogEntry (message) {
    let entry = `${currentTurn} -- ${phases[currentPhase]} -- ${message}`;

    battleLog.unshift(entry);

    renderBattleLog();
    saveGame();
}

clearLogBtn.addEventListener("click", () => {
    battleLog = [];
    renderBattleLog();
    saveGame();
});


// FINISH BATTLE

const finishBattle = document.getElementById("finish-battle-btn");
const battleSummaryModal = document.getElementById("battle-summary-modal");
const summaryContent = document.getElementById("summary-content");
const closeSummaryBtn = document.getElementById("close-summary-btn");

finishBattle.addEventListener("click", () => {
    const p1Nick = player1Nick.value || "Gracz 1";
    const p2Nick = player2Nick.value || "Gracz 2";
    const player1VP = Number(document.getElementById("p1-vp").textContent);
    const player2VP = Number(document.getElementById("p2-vp").textContent);
    const p1ArmyLeft = p1AlivePoints.textContent;
    const p2ArmyLeft = p2AlivePoints.textContent;

    clearInterval(clockInterval);
    activeClock = null;
    updateClockDisplay();

    let winnerText = "";
    if (player1VP > player2VP) {
        winnerText = `🏆 Zwycięzca: ${p1Nick}!`;
    } else if (player2VP > player1VP) {
        winnerText = `🏆 Zwycięzca: ${p2Nick}!`;
    } else {
        winnerText = "🤝 Remis!";
    }

    summaryContent.innerHTML = `<h3>${winnerText}</h3> 
                            <p>${p1Nick}: ${player1VP} VP</p> 
                            <p>Pozostała armia: ${p1ArmyLeft}</p>
                            <p>${p2Nick}: ${player2VP} VP</p> 
                            <p>Pozostała armia: ${p2ArmyLeft}</p>`;

    battleSummaryModal.classList.remove("hidden");

});

closeSummaryBtn.addEventListener("click", () => {
    battleSummaryModal.classList.add("hidden");
});


loadGame();