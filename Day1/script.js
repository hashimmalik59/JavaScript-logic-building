const showCount = document.querySelector("h1");
const incrementButton = document.querySelector(".increment");
const resetButton = document.querySelector(".reset");
const decrementButton = document.querySelector(".decrement");

let count = 0;
let userValue = +prompt("Enter your value");

incrementButton.addEventListener("click", () => {
  count = count + userValue;
  showCount.textContent = count;;
});
resetButton.addEventListener("click", () => {
  count = 0
  showCount.textContent = count;;
});
decrementButton.addEventListener("click", () => {
  count = count - userValue
  showCount.textContent = count;;
});