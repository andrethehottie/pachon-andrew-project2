const maxCredits = 9000;
const fullBuyCost = 3900;

function getRoundReward(result) {
 if (result === "win") {
    return 3000;
} else {
        return 1900;
    }
}

function showError(field, text) {
    field.classList.add("invalid");
    const message = document.getElementById("message");
    message.textContent = text;
}

function clearOutput() {
    document.getElementById("results").textContent = "";
    document.getElementById("message").textContent = "";
    document.getElementById("startCredits").classList.remove("invalid");
    document.getElementById("roundCount").classList.remove("invalid");
}


function calculateCredits() {
clearOutput();

const startField = document.getElementById("startCredits");
const roundsField = document.getElementById("roundCount");
const startCredits = Number(startField.value);
const roundCount = Number(roundsField.value);
const result = document.getElementById("roundResult").value;

if (startField.value === "" || Number.isNaN(startCredits) || startCredits < 0) {
showError(startField, "Please enter starting credits of 0 or more.");
return;
} else if (roundsField.value === "" || Number.isNaN(roundCount) || roundCount < 1) {
showError(roundsField, "Please enter at least 1 round.");
return;
}
const reward = getRoundReward(result);
const resultsList = document.getElementById("results");
let credits = startCredits;

for (let round = 1; round <= roundCount; round++) {
  credits = credits + reward;
  if (credits > maxCredits) {
    credits = maxCredits;
  }
  const item = document.createElement("li");
  item.textContent = "After round " + round + ": " + credits + " credits";
  resultsList.appendChild(item);
}
const totalEarned = reward * roundCount;
const message = document.getElementById("message");
if (credits >= fullBuyCost) {
message.textContent = "You earned " + totalEarned + ". Full buy: Vandal or Phantom plus shields!";
} else {
message.textContent = "You earned " + totalEarned + ". Save this round.";
}
}

document.getElementById("calculateBtn").addEventListener("click", calculateCredits);