const input = document.getElementById("input");
const btn = document.querySelector("form > button");
const tbody = document.querySelector("tbody");
const btnSubmit = document.getElementById("submit");
const btnReset = document.getElementById("reset");

function fahrenheit(suhu) {
  return (suhu * 9) / 5 + 32;
}

function reamur(suhu) {
  return ((suhu * 4) / 5).toFixed(2);
}

function kelvin(suhu) {
  return (suhu + 273.15).toFixed(2);
}

function getData() {
  return JSON.parse(localStorage.getItem("dataSuhu")) || [];
}

function saveData(data) {
  localStorage.setItem("dataSuhu", JSON.stringify(data));
}
function renderTable() {
  tbody.innerHTML = "";
  const data = getData();
  data.forEach((item) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.celcius}</td>
      <td>${item.fahrenheit}</td>
      <td>${item.reamur}</td>
      <td>${item.kelvin}</td>
    `;
    tbody.appendChild(tr);
  });
}
btn.addEventListener("click", (e) => {
  e.preventDefault();

  const suhuValue = Number(input.value);

  if (isNaN(suhuValue) || input.value === "") {
    alert("Input tidak sesuai");
    input.value = "";
    return;
  }

  const newData = {
    celcius: suhuValue,
    fahrenheit: fahrenheit(suhuValue),
    reamur: reamur(suhuValue),
    kelvin: kelvin(suhuValue),
  };

  const data = getData();
  data.push(newData);
  saveData(data);
  renderTable();
  input.value = "";
});

btnReset.addEventListener("click", () => {
  localStorage.removeItem("dataSuhu");
  tbody.innerHTML = "";
});

renderTable();
