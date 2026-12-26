import { playCadence, CADENCES } from "./cadence.js";

// const playMusicBtn = document.getElementById("play-music-btn");
const responseArea = document.getElementById("response-area");
// const validateBtn = document.getElementById("validate");
// const nextQuestionBtn = document.getElementById("nextQuestion");
// const displayZone = document.getElementById("display-zone");
// const correctScoreDisplay = document.getElementById("correct");
// const wrongScoreDisplay = document.getElementById("wrong");

let cachedNotesToPlayFunction;
let exerciceCheckResponse;
let correctScore = 0;
let wrongScore = 0;

// Buttons Behavior
function btnGroupSetupSwitch(group, onClick = null) {
  const buttons = group.querySelectorAll("button");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (onClick) {
        onClick(btn);
      }
    });
  });
}

function btnGroupSetupSwitchUnselect(group, onClick = null) {
  const buttons = group.querySelectorAll("button");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Si le bouton est déjà actif, on le désactive
      if (btn.classList.contains("active")) {
        btn.classList.remove("active");
        if (onClick) {
          onClick(btn);
        }
      } else {
        // Sinon on désactive les autres et on active celui-ci
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (onClick) {
          onClick(btn);
        }
      }
    });
  });
}

function btnGroupSetupToggle(group) {
  const buttons = group.querySelectorAll("button");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
    });
  });
}

function btnGroupSetupToggleAlwaysOne(group) {
  const buttons = group.querySelectorAll("button");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Si le bouton est actif, on vérifie qu'il y en a d'autres
      if (btn.classList.contains("active")) {
        const activeButtons = group.querySelectorAll("button.active");

        // On ne désactive que s'il reste au moins un autre bouton actif
        if (activeButtons.length > 1) {
          btn.classList.remove("active");
        }
      } else {
        btn.classList.add("active");
      }
    });
  });
}

function setupButtonsBehevior() {
  const switchBtns = document.querySelectorAll(".switch-btns");
  const switchUnselectBtns = document.querySelectorAll(".switch-unselect-btns");
  const toggleBtns = document.querySelectorAll(".toggle-btns");
  const toggleBtnsAlwaysOne = document.querySelectorAll(
    ".toggle-btns-always-one",
  );
  switchBtns.forEach((group) => {
    btnGroupSetupSwitch(group);
  });
  switchUnselectBtns.forEach((group) => {
    btnGroupSetupSwitchUnselect(group);
  });
  toggleBtns.forEach((group) => {
    btnGroupSetupToggle(group);
  });
  toggleBtnsAlwaysOne.forEach((group) => {
    btnGroupSetupToggleAlwaysOne(group);
  });
}

function cadenceBtns() {
  const result = document.createElement("div");
  const title = document.createElement("div");
  title.classList.add("response-label");
  title.textContent = "Cadences";
  result.appendChild(title);

  const intervalsDiv = document.createElement("div");
  intervalsDiv.classList.add("intervales-grid");
  intervalsDiv.classList.add("switch-unselect-btns");
  intervalsDiv.setAttribute("id", "intervales-responses");
  fillIntervalsGrid(intervalsDiv);
  result.appendChild(intervalsDiv);
  return result;
}

function cadencesDisplay() {
  responseArea.innerHTML = "";

  let row;

  Object.entries(CADENCES).forEach(([cadence, accords], index) => {
    if (index % 4 === 0) {
      row = document.createElement("div");
      row.classList.add("cadences-grid");
      responseArea.appendChild(row);
    }

    const btn = document.createElement("button");
    btn.innerText = cadence;

    btn.onclick = () => {
      console.log("Cadence sélectionnée :", cadence);
      console.log("Accords :", accords);
      playCadence(accords);
    };

    row.appendChild(btn);
  });
}

function runExercise() {}

// Logic
export function initialSetup() {
  // nextQuestionBtn.addEventListener("click", runExercise);
  // validateBtn.addEventListener("click", () => {
  //   exerciceCheckResponse();
  // });
  cadencesDisplay();
}

function reset() {
  validateBtn.classList.remove("hidden");
  displayZone.classList.add("hidden");
  playMusicBtn.removeEventListener("click", cachedNotesToPlayFunction);
  responseArea.innerHTML = "";
}

export function checkAnimation(result) {
  showFeedback(result);
  if (result) {
    validateBtn.classList.add("hidden");
    correctScore++;
  } else {
    wrongScore++;
  }
  correctScoreDisplay.textContent = correctScore;
  wrongScoreDisplay.textContent = wrongScore;
}

function showFeedback(success) {
  const feedback = document.createElement("div");

  feedback.className = "result-feedback";
  feedback.textContent = success ? "✅" : "❌";

  document.body.appendChild(feedback);

  setTimeout(() => {
    feedback.remove();
  }, 1000);
}
