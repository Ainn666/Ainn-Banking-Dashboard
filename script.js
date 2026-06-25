let debts = JSON.parse(localStorage.getItem("debts")) || [];
let savings = JSON.parse(localStorage.getItem("savings")) || [];

function save() {
  localStorage.setItem("debts", JSON.stringify(debts));
  localStorage.setItem("savings", JSON.stringify(savings));
}

function addDebt() {
  const name = document.getElementById("debtName").value.trim();
  const amount = parseFloat(document.getElementById("debtAmount").value);

  if (!name || isNaN(amount) || amount <= 0) return;

  debts.push({ id: Date.now(), name, amount });
  document.getElementById("debtName").value = "";
  document.getElementById("debtAmount").value = "";

  save();
  render();
}

function addSavings() {
  const name = document.getElementById("saveName").value.trim();
  const amount = parseFloat(document.getElementById("saveAmount").value);

  if (!name || isNaN(amount) || amount <= 0) return;

  savings.push({ id: Date.now(), name, amount });
  document.getElementById("saveName").value = "";
  document.getElementById("saveAmount").value = "";

  save();
  render();
}

function deleteItem(type, id) {
  if (type === "debt") {
    debts = debts.filter(d => d.id !== id);
  } else {
    savings = savings.filter(s => s.id !== id);
  }
  save();
  render();
}

function render() {
  const debtList = document.getElementById("debtList");
  const savingsList = document.getElementById("savingsList");

  debtList.innerHTML = "";
  savingsList.innerHTML = "";

  let totalDebt = 0;
  let totalSavings = 0;

  debts.forEach(d => {
    totalDebt += d.amount;

    debtList.innerHTML += `
      <li>
        <div class="item-info">
          <span class="item-name">${d.name}</span>
          <span class="item-amount">RM ${d.amount.toFixed(2)}</span>
        </div>
        <div class="actions">
          <button onclick="deleteItem('debt', ${d.id})" title="Delete entry">🗑️</button>
        </div>
      </li>
    `;
  });

  savings.forEach(s => {
    totalSavings += s.amount;

    savingsList.innerHTML += `
      <li>
        <div class="item-info">
          <span class="item-name">${s.name}</span>
          <span class="item-amount">RM ${s.amount.toFixed(2)}</span>
        </div>
        <div class="actions">
          <button onclick="deleteItem('savings', ${s.id})" title="Delete entry">🗑️</button>
        </div>
      </li>
    `;
  });

  const net = totalSavings - totalDebt;
  const netElement = document.getElementById("netBalance");

  document.getElementById("totalDebt").textContent = totalDebt.toFixed(2);
  document.getElementById("totalSavings").textContent = totalSavings.toFixed(2);
  netElement.textContent = net.toFixed(2);

  // Dynamic Net Balance coloring
  netElement.classList.remove("net-positive", "net-negative");
  if (net > 0) {
    netElement.classList.add("net-positive");
  } else if (net < 0) {
    netElement.classList.add("net-negative");
  }
}

render();