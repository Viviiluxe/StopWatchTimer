// ==== Tab Navigation ====
function showTab(tab) {
  document.getElementById("stopwatch").classList.add("hidden");
  document.getElementById("timer").classList.add("hidden");
  document.getElementById(tab).classList.remove("hidden");

  document.getElementById("stopwatchTab").classList.remove("active");
  document.getElementById("timerTab").classList.remove("active");
  document.getElementById(tab + "Tab").classList.add("active");
}

// ==== Stopwatch ====
let stopwatchInterval;
let elapsed = 0;
let running = false;

function startStopwatch() {
  if (running) return;
  running = true;
  const startTime = Date.now() - elapsed;

  stopwatchInterval = setInterval(() => {
    elapsed = Date.now() - startTime;
    updateStopwatchDisplay();
  }, 100);
}

function pauseStopwatch() {
  running = false;
  clearInterval(stopwatchInterval);
}

function resetStopwatch() {
  running = false;
  clearInterval(stopwatchInterval);
  elapsed = 0;
  updateStopwatchDisplay();
}

function updateStopwatchDisplay() {
  const totalSeconds = Math.floor(elapsed / 1000);
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");

  document.getElementById(
    "stopwatchDisplay"
  ).textContent = `${hrs}:${mins}:${secs}`;
}

// ==== Timer ====
let timerInterval;
let timerRemaining = 0;
let timerRunning = false;

function startTimer() {
  const input = document.getElementById("timerInput");
  if (!timerRunning && input.value) {
    timerRemaining = parseInt(input.value) * 1000;
    input.value = "";
  }

  if (timerRemaining <= 0) return;
  timerRunning = true;
  const endTime = Date.now() + timerRemaining;

  timerInterval = setInterval(() => {
    timerRemaining = endTime - Date.now();
    if (timerRemaining <= 0) {
      timerRemaining = 0;
      clearInterval(timerInterval);
      alert("⏰ Waktu Habis!");
    }
    updateTimerDisplay();
  }, 100);
}

function pauseTimer() {
  timerRunning = false;
  clearInterval(timerInterval);
}

function resetTimer() {
  timerRunning = false;
  clearInterval(timerInterval);
  timerRemaining = 0;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const totalSeconds = Math.floor(timerRemaining / 1000);
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");

  document.getElementById(
    "timerDisplay"
  ).textContent = `${hrs}:${mins}:${secs}`;
}
