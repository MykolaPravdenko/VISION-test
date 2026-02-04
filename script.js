// Get DOM elements
const startBtn = document.getElementById("startBtn");
const instructions = document.getElementById("instructions");
const test = document.getElementById("test");
const result = document.getElementById("result");
const letter = document.getElementById("letter");
const buttons = document.querySelectorAll(".controls button");

// Directions for the E
const directions = ["up", "down", "left", "right"];
let currentDirection;
let score = 0;
let attempts = 0;
const maxAttempts = 8; // Number of letters in one test

// Start Test button
startBtn.onclick = () => {
  instructions.classList.add("hidden"); // hide instructions
  test.classList.remove("hidden");      // show test
  score = 0;
  attempts = 0;
  nextLetter();
};

// Show a new letter
function nextLetter() {
  // pick random direction
  currentDirection = directions[Math.floor(Math.random() * directions.length)];
  // rotate the E
  letter.style.transform = rotate(currentDirection);
}

// Convert direction to CSS rotation
function rotate(dir) {
  if (dir === "up") return "rotate(0deg)";
  if (dir === "right") return "rotate(90deg)";
  if (dir === "down") return "rotate(180deg)";
  if (dir === "left") return "rotate(270deg)";
}

// Handle arrow button clicks
buttons.forEach(btn => {
  btn.onclick = () => {
    attempts++;
    if (btn.dataset.dir === currentDirection) {
      score++;
    }

    if (attempts >= maxAttempts) {
      endTest();
    } else {
      nextLetter();
    }
  };
});

// End the test and show results
function endTest() {
  test.classList.add("hidden");
  result.classList.remove("hidden");

  result.innerHTML = `
    <h2>Test Complete</h2>
    <p>You identified ${score} out of ${attempts} letters correctly.</p>
    <p><em>This test is for informational purposes only and does not replace a professional eye exam.</em></p>
  `;
}
