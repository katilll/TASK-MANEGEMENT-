/* PARTICLE BACKGROUND */
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];
for (let i = 0; i < 60; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(106,90,205,0.7)";
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}
animateParticles();

/* TASK DATA */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const title = document.getElementById("title").value.trim();
  const desc = document.getElementById("description").value.trim();
  const date = document.getElementById("date").value;

  if (!title || !date) {
    alert("Task title and date required");
    return;
  }

  tasks.push({
    id: Date.now(),
    title,
    desc,
    date,
    completed: false
  });

  saveTasks();
  showOverview();
}

/* NAV ACTIVE */
function setActive(el) {
  document.querySelectorAll(".hero-nav span")
    .forEach(s => s.classList.remove("active"));
  if (el) el.classList.add("active");
}

/* OVERVIEW */
function showOverview(el) {
  setActive(el);
  document.getElementById("heroSubtitle").innerText =
    "Overview of all tasks";

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const today = new Date().toISOString().split("T")[0];
  const upcoming = tasks.filter(t => !t.completed && t.date >= today).length;

  document.getElementById("heroContent").innerHTML = `
    <div class="stat-card"><p>Total Tasks</p><h2>${total}</h2></div>
    <div class="stat-card"><p>Pending Tasks</p><h2>${pending}</h2></div>
    <div class="stat-card"><p>Completed Tasks</p><h2>${completed}</h2></div>
    <div class="stat-card"><p>Upcoming Deadlines</p><h2>${upcoming}</h2></div>
  `;
}

/* TASKS */
function showTasks(el) {
  setActive(el);
  document.getElementById("heroSubtitle").innerText =
    "Active tasks";

  const active = tasks.filter(t => !t.completed);

  document.getElementById("heroContent").innerHTML =
    active.length
      ? active.map(t => `
          <div class="stat-card">
            <h3>${t.title}</h3>
            <p>${t.desc || "No description"}</p>
            <small>Due: ${t.date}</small>
          </div>
        `).join("")
      : `<p style="color:white">No active tasks</p>`;
}

/* DEADLINES */
function showDeadlines(el) {
  setActive(el);
  document.getElementById("heroSubtitle").innerText =
    "Upcoming deadlines";

  const sorted = tasks
    .filter(t => !t.completed)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  document.getElementById("heroContent").innerHTML =
    sorted.length
      ? sorted.map(t => `
          <div class="stat-card">
            <h3>${t.title}</h3>
            <p>${t.desc || "No description"}</p>
            <small>Deadline: ${t.date}</small>
          </div>
        `).join("")
      : `<p style="color:white">No deadlines</p>`;
}

/* COMPLETED */
function showCompleted(el) {
  setActive(el);
  document.getElementById("heroSubtitle").innerText =
    "Completed tasks";

  const done = tasks.filter(t => t.completed);

  document.getElementById("heroContent").innerHTML =
    done.length
      ? done.map(t => `
          <div class="stat-card">
            <h3>${t.title}</h3>
            <p>${t.desc || "No description"}</p>
            <small>Completed ✔</small>
          </div>
        `).join("")
      : `<p style="color:white">No completed tasks</p>`;
}

/* LOAD */
showOverview();
