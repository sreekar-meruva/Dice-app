const dice = document.getElementById("dice");
const result = document.getElementById("result");
const dots = document.querySelectorAll(".dot");

// Dot positions in a 3x3 grid:
// 0 1 2
// 3 4 5
// 6 7 8

const dicePatterns = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8]
};

function renderDice(number) {
  dots.forEach(dot => dot.classList.remove("active"));

  dicePatterns[number].forEach(index => {
    dots[index].classList.add("active");
  });

  result.textContent = `Rolled Number: ${number}`;
}

async function rollDice() {
  try {
    const response = await fetch("http://127.0.0.1:8000/generate");
    const data = await response.json();
    const rolledNumber = data.rolled_number;
    renderDice(rolledNumber);
  } catch (error) {
    console.error("Error calling API:", error);
    result.textContent = "Error connecting to API";
  }
}

dice.addEventListener("click", rollDice);

// Optional initial state
renderDice(1);