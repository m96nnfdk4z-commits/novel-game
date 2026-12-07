
/* =================================
   Novel Game - Dialogue System
================================= */

// Game settings
const GAME_CONFIG = {
  textSpeed: 35,
  scenarioPath: "scenarios/scenario01.json"
};

// Game state
const state = {
  scenario: [],
  currentIndex: 0,
  typing: false,
  finished: false,
  timer: null,
  charIndex: 0
};

// UI elements
const speakerElement = document.getElementById("speaker");
const dialogueElement = document.getElementById("dialogue-text");
const indicatorElement = document.getElementById("next-indicator");

// Load scenario
async function loadScenario() {
  try {
    const response = await fetch(GAME_CONFIG.scenarioPath);

    if (!response.ok) {
      throw new Error("Scenario could not be loaded.");
    }

    state.scenario = await response.json();
    startGame();

  } catch (error) {
    console.error(error);
    speakerElement.textContent = "SYSTEM";
    dialogueElement.textContent =
      "シナリオを読み込めませんでした。";
  }
}

// Start game
function startGame() {
  state.currentIndex = 0;
  state.finished = false;
  showDialogue();
}

// Display dialogue
function showDialogue() {
  clearInterval(state.timer);

  const line = state.scenario[state.currentIndex];

  if (!line) {
    endScenario();
    return;
  }
  
  const backgroundElement =
    document.getElementById("background");

  backgroundElement.style.backgroundImage =
    line.background
      ? `url("${line.background}")`
      : "none";

  backgroundElement.style.backgroundSize = "cover";
  backgroundElement.style.backgroundPosition = "center";
  backgroundElement.style.backgroundRepeat = "no-repeat";

  const characterElement =
    document.getElementById("characters");

  characterElement.style.backgroundImage =
    line.character
      ? `url("${line.character}")`
      : "none";

  characterElement.style.backgroundSize = "contain";
  characterElement.style.backgroundPosition = "center bottom";
  characterElement.style.backgroundRepeat = "no-repeat";
  
    line.background
        ? `url("${line.background}")`
        : "none";

backgroundElement.style.backgroundSize = "cover";
backgroundElement.style.backgroundPosition = "center";
backgroundElement.style.backgroundRepeat = "no-repeat";

  speakerElement.textContent = line.name || "";
  dialogueElement.textContent = "";

  state.charIndex = 0;
  state.typing = true;

  indicatorElement.style.display = "none";

  state.timer = setInterval(() => {
    if (state.charIndex < line.text.length) {
      dialogueElement.textContent +=
        line.text[state.charIndex];

      state.charIndex++;
    } else {
      finishTyping();
    }
  }, GAME_CONFIG.textSpeed);
}

// Finish text animation
function finishTyping() {
  clearInterval(state.timer);

  const line = state.scenario[state.currentIndex];

  dialogueElement.textContent = line.text;
  state.typing = false;

  indicatorElement.style.display = "block";
}

// Move to next dialogue
function nextDialogue() {
  if (state.finished) return;

  // Show all text immediately
  if (state.typing) {
    finishTyping();
    return;
  }

  // Move to next line
  state.currentIndex++;
  showDialogue();
}

// End scenario
function endScenario() {
  clearInterval(state.timer);

  state.finished = true;
  state.typing = false;

  speakerElement.textContent = "SYSTEM";
  dialogueElement.textContent = "このシナリオは終了しました。";

  indicatorElement.style.display = "none";
}

// Input controls
document.getElementById("game-screen")
  .addEventListener("click", (event) => {

    // Ignore clicks on external controls in the future
    if (event.target.closest("button")) return;

    nextDialogue();
  });

// Initialize game
loadScenario();
