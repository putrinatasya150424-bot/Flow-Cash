const form = document.getElementById("form");
const list = document.getElementById("transactions");
let data = JSON.parse(localStorage.getItem("flowcash")) || [];

function saveData() {
  localStorage.setItem("flowcash", JSON.stringify(data));
}

function render() {
  list.innerHTML = "";
  data.forEach((tx, i) => {
    list.innerHTML += `
      <li>${tx.desc} - Rp${tx.amount}
      <button onclick="removeTx(${i})" style="background:#d32f2f; color:#fff; border:none; padding:5px 10px; border-radius:5px; cursor:pointer;">X</button>
      </li>`;
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const desc = form.desc.value;
  const amount = form.amount.value;
  data.push({desc, amount});
  saveData();
  render();
  form.reset();
});

function removeTx(i) {
  data.splice(i, 1);
  saveData();
  render();
}

function resetData() {
  if (confirm("Yakin ingin hapus semua data?")) {
    data = [];
    saveData();
    render();
  }
}

render();
