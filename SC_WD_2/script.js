let startTime = 0;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const historyBtn = document.getElementById("history");
const laps = document.getElementById("laps");
const lapHistory = document.getElementById("lapHistory");
const historyBox = document.getElementById("historyBox");
const clearHistoryBtn = document.getElementById("clearHistory");

function formatTime(ms) {
  let milliseconds = String(ms % 1000).padStart(3, "0");
  let totalSeconds = Math.floor(ms / 1000);
  let hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  let minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  let seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

function updateTime() {
  elapsedTime = Date.now() - startTime;
  display.textContent = formatTime(elapsedTime);
}

// Stopwatch controls
startBtn.addEventListener("click", () => {
  if (!timerInterval) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTime, 10);
  }
});

pauseBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsedTime = 0;
  display.textContent = "00:00:00.000";
  laps.innerHTML = "";
});

lapBtn.addEventListener("click", () => {
  if (elapsedTime > 0) {
    const lapTime = formatTime(elapsedTime);
    const li = document.createElement("li");
    li.textContent = lapTime;
    laps.appendChild(li);

    // save in localStorage
    let history = JSON.parse(localStorage.getItem("lapHistory")) || [];
    history.push(lapTime);
    localStorage.setItem("lapHistory", JSON.stringify(history));
  }
});

historyBtn.addEventListener("click", () => {
  historyBox.classList.toggle("hidden");
  renderHistory();
});

function renderHistory() {
  lapHistory.innerHTML = "";
  let history = JSON.parse(localStorage.getItem("lapHistory")) || [];
  history.forEach((time, index) => {
    const li = document.createElement("li");
    li.innerHTML = `#${index + 1} → ${time} 
      <button class="delete-btn" data-index="${index}">🗑</button>`;
    lapHistory.appendChild(li);
  });

  // Attach delete event to each button
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      let idx = e.target.dataset.index;
      deleteHistoryItem(idx);
    });
  });
}

function deleteHistoryItem(index) {
  let history = JSON.parse(localStorage.getItem("lapHistory")) || [];
  history.splice(index, 1);
  localStorage.setItem("lapHistory", JSON.stringify(history));
  renderHistory();
}

// Clear all history
clearHistoryBtn.addEventListener("click", () => {
  localStorage.removeItem("lapHistory");
  renderHistory();
});

// 🌌 Moving Stars Background
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createStars(count) {
  stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2,
      speed: Math.random() * 0.5 + 0.2
    });
  }
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();
  });
}

function updateStars() {
  stars.forEach(star => {
    star.y += star.speed;
    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  });
}

function animateStars() {
  drawStars();
  updateStars();
  requestAnimationFrame(animateStars);
}

createStars(200);
animateStars();
