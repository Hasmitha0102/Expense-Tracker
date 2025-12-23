const userName = localStorage.getItem("userName");
const monthlyIncome = Number(localStorage.getItem("monthlyIncome"));
document.getElementById("welcome").innerText = `Welcome, ${userName}`;
document.getElementById("monthlyIncomeDisplay").innerText = monthlyIncome;
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
function render() {
  let totalExpense = 0;
  let extraIncome = 0;
  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";
  transactions.forEach((t, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>₹ ${t.amount}</td>
      <td>${t.type}</td>
      <td>${t.date}</td>
      <td><button onclick="deleteTransaction(${index})">X</button></td>
    `;
    tableBody.appendChild(row);
    if (t.type === "expense") totalExpense += t.amount;
    else extraIncome += t.amount;
  });
  document.getElementById("totalExpense").innerText = totalExpense;
  document.getElementById("balance").innerText =
    monthlyIncome + extraIncome - totalExpense;
}
document.getElementById("add-button").addEventListener("click", () => {
  const date = document.getElementById("date").value;
  const amount = Number(document.getElementById("amount").value);
  const type = document.getElementById("type").value;
  if (!date || !amount || !type) {
    alert("Fill all fields");
    return;
  }
  transactions.push({ date, amount, type });
  localStorage.setItem("transactions", JSON.stringify(transactions));
  render();
});
function deleteTransaction(index) {
  transactions.splice(index, 1);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  render();
}
render();

