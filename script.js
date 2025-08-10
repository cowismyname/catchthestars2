const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreDisplay = document.getElementById("score");

let basket = { x: canvas.width / 2 - 25, y: canvas.height - 30, width: 50, height: 20 };
let stars = [];
let score = 0;

// Controls
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && basket.x > 0) basket.x -= 20;
  if (e.key === "ArrowRight" && basket.x < canvas.width - basket.width) basket.x += 20;
});

// Create stars
function spawnStar() {
  stars.push({
    x: Math.random() * (canvas.width - 20),
    y: 0,
    size: 15,
    speed: 2 + Math.random() * 3
  });
}
setInterval(spawnStar, 800);

// Draw basket
function drawBasket() {
  ctx.fillStyle = "orange";
  ctx.fillRect(basket.x, basket.y, basket.width, basket.height);
}

// Draw stars
function drawStars() {
  ctx.fillStyle = "yellow";
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size / 2, 0, Math.PI * 2);
    ctx.fill();
  });
}

// Update stars
function updateStars() {
  for (let i = stars.length - 1; i >= 0; i--) {
    stars[i].y += stars[i].speed;

    // Catch star
    if (
      stars[i].y + stars[i].size > basket.y &&
      stars[i].x > basket.x &&
      stars[i].x < basket.x + basket.width
    ) {
      stars.splice(i, 1);
      score++;
      scoreDisplay.textContent = `Score: ${score}`;
    }

    // Remove if off screen
    else if (stars[i].y > canvas.height) {
      stars.splice(i, 1);
    }
  }
}

// Main loop
function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBasket();
  drawStars();
  updateStars();
  requestAnimationFrame(gameLoop);
}

gameLoop();

// Touch controls
document.getElementById("leftBtn").addEventListener("touchstart", () => {
    if (basket.x > 0) basket.x -= 20;
  });
  
  document.getElementById("rightBtn").addEventListener("touchstart", () => {
    if (basket.x < canvas.width - basket.width) basket.x += 20;
  });
  