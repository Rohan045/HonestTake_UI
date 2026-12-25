"use strict";

const budget = 1000;
const step = 100;
const byId = id => document.getElementById(id);
const money = amount => "₹" + amount.toLocaleString("en-IN");
const reason = byId("reason");
const meter = document.querySelector(".meter");

for (let i = 0; i < budget / step; i++) {
  meter.append(document.createElement("span"));
}

const cafes = Array.from(document.querySelectorAll(".cafes article"), card => {
  const name = card.querySelector("h2").textContent;
  const controls = byId("stepper").content.firstElementChild.cloneNode(true);
  controls.setAttribute("aria-label", name);
  const minus = controls.querySelector(".minus");
  const plus = controls.querySelector(".plus");
  minus.setAttribute("aria-label", "Remove ₹100 from " + name);
  plus.setAttribute("aria-label", "Add ₹100 to " + name);
  const cafe = { name, color: card.className, amount: 0, minus, plus, value: controls.querySelector("strong") };
  minus.addEventListener("click", () => change(cafe, -step));
  plus.addEventListener("click", () => change(cafe, step));
  card.append(controls);
  return cafe;
});

function remaining() {
  return budget - cafes.reduce((sum, cafe) => sum + cafe.amount, 0);
}

function change(cafe, delta) {
  if (cafe.amount + delta < 0 || delta > remaining()) return;
  cafe.amount += delta;
  renderBudget(cafe.name + " " + money(cafe.amount) + ".");
}

function renderBudget(message = "") {
  const left = remaining();
  byId("left").textContent = money(left);
  byId("next-label").textContent = left === budget ? "Keep all & continue" : "Continue";
  let segment = 0;
  for (const cafe of cafes) {
    cafe.value.textContent = money(cafe.amount);
    // Keep focus on the last button used, even at a budget limit.
    cafe.minus.setAttribute("aria-disabled", cafe.amount === 0);
    cafe.plus.setAttribute("aria-disabled", left === 0);
    for (let i = 0; i < cafe.amount; i += step) {
      meter.children[segment++].className = cafe.color;
    }
  }
  while (segment < meter.children.length) meter.children[segment++].className = "";
  byId("announcement").textContent = message + " " + money(left) + " left.";
}

function addRow(name, amount, color) {
  const row = document.createElement("div");
  row.className = color;
  const label = document.createElement("dt");
  const value = document.createElement("dd");
  label.textContent = name;
  value.textContent = money(amount);
  row.append(label, value);
  byId("breakdown").append(row);
}

function review() {
  const left = remaining();
  const most = Math.max(...cafes.map(cafe => cafe.amount));
  const leaders = cafes.filter(cafe => cafe.amount === most);
  const names = leaders.length === cafes.length ? "all three cafés" : leaders.map(cafe => cafe.name).join(" and ");
  let insight;
  let question;
  if (left === budget) {
    insight = "You kept the full ₹1,000 and passed on all three cafés.";
    question = "What’s the main reason you kept it all?";
  } else if (leaders.length > 1) {
    insight = "You gave " + names + " " + money(most) + " each.";
    question = "What mattered most when you chose this split?";
  } else {
    insight = most === budget
      ? "You put all ₹1,000 toward " + names + "."
      : "Of the three cafés, " + names + " got the most at " + money(most) + ".";
    question = "What was the main reason you chose " + names + "?";
  }
  if (left > budget / 2 && left < budget) {
    insight += " You kept " + money(left) + ".";
    question = "What’s the main reason you kept most of your budget?";
  }
  byId("insight").textContent = insight;
  byId("question").textContent = question;
  byId("breakdown").replaceChildren();
  cafes.forEach(cafe => addRow(cafe.name, cafe.amount, cafe.color));
  addRow("Kept unspent", left, "kept");
  byId("allocate").hidden = true;
  byId("review").hidden = false;
  byId("review-title").textContent = "Your split";
  byId("review-title").focus();
}

function clearError() {
  reason.removeAttribute("aria-invalid");
  byId("error").hidden = true;
}

function reset() {
  cafes.forEach(cafe => { cafe.amount = 0; });
  reason.value = "";
  byId("quote").textContent = "";
  byId("breakdown").replaceChildren();
  byId("insight").textContent = "";
  byId("question").textContent = "";
  clearError();
  renderBudget("Budget reset.");
}

function showChoices() {
  byId("review").hidden = true;
  byId("result").hidden = true;
  byId("explain").hidden = false;
  byId("allocate").hidden = false;
  document.querySelector("h1").focus();
}

byId("reset").addEventListener("click", reset);
byId("next").addEventListener("click", review);
byId("edit").addEventListener("click", () => {
  clearError();
  showChoices();
});
reason.addEventListener("input", clearError);
byId("finish").addEventListener("click", () => {
  if (!reason.value.trim()) {
    byId("error").hidden = false;
    reason.setAttribute("aria-invalid", "true");
    reason.focus();
    return;
  }
  byId("quote").textContent = reason.value.trim();
  byId("explain").hidden = true;
  byId("result").hidden = false;
  byId("review-title").textContent = "Your summary";
  byId("review-title").focus();
});
byId("restart").addEventListener("click", () => {
  reset();
  showChoices();
});

renderBudget();
byId("allocate").hidden = false;
