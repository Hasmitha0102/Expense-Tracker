const userName = localStorage.getItem("userName");
const monthlyIncome = Number(localStorage.getItem("monthlyIncome"));
welcome.innerText = `Welcome, ${userName}`;
monthlyIncomeDisplay.innerText = monthlyIncome;
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function render() {
  let totalExpense = 0;
  let extraIncome = 0;
  tableBody.innerHTML = "";

  transactions.forEach((t, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${t.date}</td>
      <td>${t.type}</td>
      <td>₹ ${t.amount}</td>
      <td><button onclick="deleteTransaction(${index})">X</button></td>
    `;
    tableBody.appendChild(row);

    t.type === "expense" ? totalExpense += t.amount : extraIncome += t.amount;
  });

  totalExpenseSpan = document.getElementById("totalExpense");
  totalExpenseSpan.innerText = totalExpense;
  balance.innerText = monthlyIncome + extraIncome - totalExpense;
}

add-button.addEventListener("click", () => {
  const date = date.value;
  const amount = Number(amount.value);
  const type = type.value;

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
