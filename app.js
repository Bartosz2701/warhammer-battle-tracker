const rollBtn = document.getElementById("roll-btn");
const score = document.getElementById("score");

function rollDice () {
    const result = Math.floor(Math.random() * 6) + 1;
    score.textContent = result;
}

rollBtn.addEventListener("click", rollDice);