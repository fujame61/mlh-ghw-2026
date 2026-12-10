// Tip Calculator — pure calculation logic, kept separate from the DOM
// so it can be tested without a browser.

function calculateTip(bill, tipPercent, people) {
  if (!Number.isFinite(bill) || bill < 0) throw new Error("Bill must be a number >= 0.");
  if (!Number.isFinite(tipPercent) || tipPercent < 0) throw new Error("Tip must be a number >= 0.");
  if (!Number.isInteger(people) || people < 1) throw new Error("People must be a whole number >= 1.");
  const tipTotal = bill * (tipPercent / 100);
  const total = bill + tipTotal;
  const round = (n) => Math.round(n * 100) / 100;
  return { tipTotal: round(tipTotal), total: round(total), tipPerPerson: round(tipTotal / people), totalPerPerson: round(total / people) };
}

if (typeof document !== "undefined") {
const $ = (id) => document.getElementById(id);
const money = (n) => "$" + n.toFixed(2);
let selectedTip = 15;

function update() {
  const errorEl = $("error");
  errorEl.textContent = "";
  const bill = parseFloat($("bill").value);
  const people = parseInt($("people").value, 10);
  const custom = parseFloat($("customTip").value);
  const tip = Number.isFinite(custom) && $("customTip").value !== "" ? custom : selectedTip;
  try {
    const r = calculateTip(bill, tip, people);
    $("tipPerPerson").textContent = money(r.tipPerPerson);
    $("totalPerPerson").textContent = money(r.totalPerPerson);
    $("totalBill").textContent = money(r.total);
  } catch (e) {
    errorEl.textContent = e.message;
    $("tipPerPerson").textContent = "$0.00";
    $("totalPerPerson").textContent = "$0.00";
    $("totalBill").textContent = "$0.00";
  }
}

document.querySelectorAll("#tips button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#tips button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedTip = parseFloat(btn.dataset.tip);
    $("customTip").value = "";
    update();
  });
});
["bill", "customTip", "people"].forEach((id) => $(id).addEventListener("input", update));
update();
}

if (typeof module !== "undefined") module.exports = { calculateTip };
