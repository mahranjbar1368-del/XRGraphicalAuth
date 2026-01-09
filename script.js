
const matrix = document.getElementById('matrix');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');
const status = document.getElementById('status');

const icons = ['soccer', 'plane', 'target'];
const rows = 4;
const cols = 4;
let selections = [];
let registeredPassword = [];

function createMatrix() {
  matrix.innerHTML = '';
  selections = [];

  for (let i = 0; i < rows * cols; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    const row = Math.floor(i / cols);
    const icon = icons[row % icons.length];
    const img = document.createElement('img');
    img.src = `icons/${icon}.png`;
    img.alt = icon;
    cell.dataset.icon = icon;
    cell.dataset.row = row;
    cell.appendChild(img);

    cell.addEventListener('click', () => toggleSelection(cell, row));
    matrix.appendChild(cell);
  }
}

function toggleSelection(cell, row) {
  const alreadySelected = cell.classList.contains('selected');
  const rowCells = [...matrix.children].filter(c => parseInt(c.dataset.row) === row);

  rowCells.forEach(c => c.classList.remove('selected'));

  if (!alreadySelected) {
    cell.classList.add('selected');
  }

  updateSelections();
}

function updateSelections() {
  selections = [...matrix.children]
    .filter(cell => cell.classList.contains('selected'))
    .map(cell => cell.dataset.icon);

  const rowsSelected = new Set(
    [...matrix.children]
      .filter(cell => cell.classList.contains('selected'))
      .map(cell => cell.dataset.row)
  );

  const allRowsSelected = rowsSelected.size === icons.length;

  registerBtn.disabled = !allRowsSelected;
  loginBtn.disabled = !allRowsSelected;

  status.textContent = allRowsSelected
    ? `Status: Ready (${selections.length} selected)`
    : "Status: Select at least 1 element from each row (set)";
}

registerBtn.addEventListener('click', () => {
  registeredPassword = [...selections];
  alert("Registered with: " + registeredPassword.join(", "));
});

loginBtn.addEventListener('click', () => {
  const result = JSON.stringify(selections) === JSON.stringify(registeredPassword);
  alert(`Login ${result ? "successful" : "failed"} with: ${selections.join(", ")}`);
});

createMatrix();
