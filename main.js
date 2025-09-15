const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const customInput = document.getElementById("custom");
const tipButtons = document.querySelectorAll(".card-tips__grids--option");
const tipCustom = document.querySelector(".card-tips__grids--custom");
const tipAmount = document.querySelector(".card-calc__tips--total");
const totalAmount = document.querySelector(".card-calc__total--value");
const error = document.getElementById("people-error");
const resetBtn = document.querySelector(".card-calc__reset-btn");

let billValue = 0;
let peopleValue = 0;
let tipValue = 0.05;

function handleBillInput() {
  billValue = parseFloat(billInput.value) || 0;
  calculate();
}
function handlePeopleInput() {
  peopleValue = parseFloat(peopleInput.value) || 0;
  if (peopleValue < 1) {
    error.style.color = "red";
    error.textContent = "Can not be zero";
  } else {
    error.textContent = "";
    calculate();
  }
}
function handleReset() {
  billInput.value = "0.00";
  peopleInput.value = "0";
  tipButtons.forEach((b) => b.classList.remove("active"));
  billValue = 0;
  peopleValue = 1;
  tipValue = 0.15;
  tipAmount.innerText = "$0.00";
  totalAmount.innerText = "$0.00";
  if (tipCustom) {
    tipCustom.value = "";
  }
}
function handleTip(e) {
  tipButtons.forEach((b) => b.classList.remove("active"));
  e.target.classList.add("active"); // e.target being the button

  let value = e.target.innerText.replace("%", "");
  tipValue = parseFloat(value) / 100;

  calculate();
}
function handleCustomTip() {
  tipButtons.forEach((b) => b.classList.remove("active"));
  const customValue = parseFloat(customInput.value) || 0;
  if (isNaN(customValue) || customValue >= 0) {
    tipValue = customValue / 100;
    tipCustom.innerText = value + "%"; // show the percentage
    calculate();
  } else {
    calculate();
  }
}
function calculate() {
  if (peopleValue >= 1) {
    let tip = (billValue * tipValue) / peopleValue;
    let amount = (billValue * tipValue + billValue) / peopleValue;

    tipAmount.innerText = "$" + tip.toFixed(2);
    totalAmount.innerText = "$" + amount.toFixed(2);
  }
}
// Bill input
billInput.addEventListener("input", handleBillInput);
// people input
peopleInput.addEventListener("input", handlePeopleInput);
// active tip button
tipButtons.forEach((btn) => {
  btn.addEventListener("click", handleTip);
});
tipCustom.addEventListener("input", handleCustomTip);
resetBtn.addEventListener("click", handleReset);
