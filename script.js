const form = document.getElementById("generation-form");
const intervalInput = document.getElementById("interval");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const table = document.getElementById("data-table");
const tableBody = document.getElementById("table-body");
const statusText = document.getElementById("status");

let timer = null;
let rowNumber = 0;

function randomNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

function addRow() {
    rowNumber++;

    const row = document.createElement("tr");

    const values = [
        rowNumber,
        randomNumber(),
        randomNumber(),
        randomNumber()
    ];

    for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    }

    tableBody.appendChild(row);

    statusText.textContent = "Згенеровано рядків: " + rowNumber;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const interval = Number(intervalInput.value);

    if (timer !== null) {
        return;
    }

    tableBody.textContent = "";
    rowNumber = 0;

    table.hidden = false;

    startButton.disabled = true;
    stopButton.disabled = false;
    intervalInput.disabled = true;

    statusText.textContent = "Генерацію розпочато.";

    timer = setInterval(addRow, interval * 1000);
});

stopButton.addEventListener("click", function () {
    clearInterval(timer);
    timer = null;

    startButton.disabled = false;
    stopButton.disabled = true;
    intervalInput.disabled = false;

    statusText.textContent =
        "Генерацію зупинено. Кількість рядків: " + rowNumber;
});