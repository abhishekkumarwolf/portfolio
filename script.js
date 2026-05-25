// === Cyberpunk Portfolio JavaScript ===

document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".tab-link");
  const sections = document.querySelectorAll(".section");
  let char = 0;
  let index = 0;

  function showSection(targetId) {
    sections.forEach(section => {
      section.classList.toggle("hidden", section.id !== targetId);
      section.classList.toggle("active", section.id === targetId);
    });
  }

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href").replace("#", "");
      showSection(targetId);
    });
  });

  showSection("home");

 
});

// --- Welcome Screen ---
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("welcome-screen").style.display = "none";
    const topText = document.querySelector(".top-center-text");
    if (topText) topText.style.display = "block";
  }, 3500);
});

// --- Matrix Background ---

function drawMatrix() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#0f0';
  ctx.font = `${fontSize}px monospace`;

  drops.forEach((y, x) => {
    const text = characters[Math.floor(Math.random() * characters.length)];
    ctx.fillText(text, x * fontSize, y * fontSize);

    if (y * fontSize > canvas.height && Math.random() > 0.975) {
      drops[x] = 0;
    }
    drops[x]++;
  });
}

setInterval(drawMatrix, 33);

// --- Spaceship Follows Cursor with Trail ---
const spaceship = document.getElementById("spaceship-cursor");
let lastX = 0;

document.addEventListener("mousemove", (e) => {
  const x = e.clientX;
  const y = e.clientY;

  spaceship.style.left = `${x}px`;
  spaceship.style.top = `${y}px`;
  spaceship.style.transform = `translate(-50%, -50%) rotate(${getRotationAngle(x)}deg)`;

  createTrail(shipX, shipY);
});

function getRotationAngle(x) {
  const angle = x > lastX ? 10 : -10;
  lastX = x;
  return angle;
}

let lastTrailX = 0;
const minDistance = 5; // pixels minimum horizontal distance between trails

function createTrail(x, y, direction) {
  const trail = document.createElement("div");
  trail.className = "spaceship-trail";
  trail.style.left = `${x}px`;
  trail.style.top = `${y}px`;

  // Tilt trail based on horizontal direction (-10 to 10 degrees)
  trail.style.transform = `translate(-50%, -50%) rotate(${direction * 10}deg)`;
  
  document.body.appendChild(trail);

  setTimeout(() => {
    trail.style.opacity = "0";
    setTimeout(() => trail.remove(), 500);
  }, 50);
}


function getRotationAngle(x) {
  return x > lastTrailX ? 10 : -10;
}

const spaceship1 = document.getElementById("spaceship-cursor");
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let shipX = mouseX;
let shipY = mouseY;
let lastX1 = shipX;
let isMoving = false;
let idleTimeout;

document.body.style.cursor = 'none'; // Start hidden

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // When mouse moves, show default cursor
  if (!isMoving) {
    isMoving = true;
    document.body.style.cursor = 'auto'; // Show default cursor
    spaceship.style.opacity = '1';        // Show spaceship
  }

  clearTimeout(idleTimeout);

  // Set idle after 1.5 seconds of no movement
  idleTimeout = setTimeout(() => {
    isMoving = false;
    document.body.style.cursor = 'none';  // Hide cursor when idle
  }, 1500);
});

// Animation loop for smooth follow and vanish logic
function animate() {
  const distX = mouseX - shipX;
  const distY = mouseY - shipY;

  shipX += distX * 0.04;
  shipY += distY * 0.04;

  spaceship.style.left = `${shipX}px`;
  spaceship.style.top = `${shipY}px`;
  
  // Rotate spaceship based on horizontal movement direction
  spaceship.style.transform = `translate(-50%, -50%) rotate(${getRotationAngle(shipX)}deg)`;

  // If spaceship close enough to cursor and idle, hide spaceship
  if (!isMoving && Math.abs(shipX - mouseX) < 1 && Math.abs(shipY - mouseY) < 1) {
    spaceship.style.opacity = '0'; // vanish spaceship
  } else {
    spaceship.style.opacity = '1'; // show spaceship when moving or catching
  }

  lastX = shipX;
  requestAnimationFrame(animate);
}

animate();

function getRotationAngle(x) {
  const angle = x > lastX ? 10 : -10;
  return angle;
}














