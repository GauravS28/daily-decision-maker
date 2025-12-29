const optionInput = document.getElementById("optionInput");
const addOptionBtn = document.getElementById("addOption");
const optionsList = document.getElementById("optionsList");
const spinBtn = document.getElementById("spinBtn");
const resultText = document.getElementById("resultText");
const historyList = document.getElementById("historyList");

let options = [];
let history = JSON.parse(localStorage.getItem("decisionHistory")) || [];

// Add option
addOptionBtn.onclick = () => {
  const value = optionInput.value.trim();
  if (!value) return;

  options.push(value);
  optionInput.value = "";
  renderOptions();
};

// Render options
function renderOptions() {
  optionsList.innerHTML = "";
  options.forEach((opt, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${opt} <span onclick="removeOption(${index})">✖</span>`;
    optionsList.appendChild(li);
  });
}

// Remove option
function removeOption(index) {
  options.splice(index, 1);
  renderOptions();
}

// Spin logic
spinBtn.onclick = () => {
  if (options.length === 0) {
    alert("Add some options first!");
    return;
  }

  spinBtn.disabled = true;
  resultText.textContent = "Spinning... 🎡";

  setTimeout(() => {
    const choice = options[Math.floor(Math.random() * options.length)];
    resultText.textContent = `✅ You should: ${choice}`;
    saveHistory(choice);
    spinBtn.disabled = false;
  }, 1500);
};

// Save history
function saveHistory(choice) {
  const time = new Date().toLocaleTimeString();
  history.unshift(`${choice} (${time})`);
  history = history.slice(0, 5);
  localStorage.setItem("decisionHistory", JSON.stringify(history));
  renderHistory();
}

// Render history
function renderHistory() {
  historyList.innerHTML = "";
  history.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
  });
}

renderHistory();
