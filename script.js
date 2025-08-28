// -------------------------------
// Part 1: Variables + Conditionals
// -------------------------------
document.getElementById("checkAgeBtn").addEventListener("click", () => {
  let age = parseInt(document.getElementById("userAge").value);
  
  if (isNaN(age)) {
    document.getElementById("ageResult").textContent = "❌ Please enter a valid number!";
  } else if (age >= 18) {
    document.getElementById("ageResult").textContent = "✅ You are an adult.";
  } else {
    document.getElementById("ageResult").textContent = "🧒 You are under 18.";
  }
});

// -------------------------------
// Part 2: Functions (Reusability)
// -------------------------------

// Function 1: Add two numbers
function addNumbers(a, b) {
  return a + b;
}

// Function 2: Format result text
function displayResult(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

document.getElementById("calcTotalBtn").addEventListener("click", () => {
  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(n1) || isNaN(n2)) {
    displayResult("totalResult", "❌ Please enter valid numbers!");
  } else {
    let total = addNumbers(n1, n2);
    displayResult("totalResult", `✅ The total is: ${total}`);
  }
});

// -------------------------------
// Part 3: Loops
// -------------------------------
document.getElementById("countdownBtn").addEventListener("click", () => {
  let list = document.getElementById("countdownList");
  list.innerHTML = ""; // clear old results
  
  // Example 1: For loop countdown
  for (let i = 5; i >= 1; i--) {
    let li = document.createElement("li");
    li.textContent = `Countdown: ${i}`;
    list.appendChild(li);
  }

  // Example 2: While loop
  let i = 1;
  while (i <= 3) {
    let li = document.createElement("li");
    li.textContent = `Extra step ${i}`;
    list.appendChild(li);
    i++;
  }
});

// -------------------------------
// Part 4: DOM Manipulation
// -------------------------------

// Toggle theme
document.getElementById("toggleBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Add new list items dynamically
document.getElementById("addItemBtn").addEventListener("click", () => {
  let li = document.createElement("li");
  li.textContent = "📌 New Item";
  document.getElementById("dynamicList").appendChild(li);
});

// Add interaction: click on list item to remove
document.getElementById("dynamicList").addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    event.target.remove();
  }
});
