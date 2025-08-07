// Halaman Switch
const startBtn = document.getElementById("startBtn");
const backBtn = document.getElementById("backBtn");
const welcomePage = document.getElementById("welcome-page");
const todoPage = document.getElementById("todo-page");

// To-do App
const addBtn = document.getElementById("addBtn");
const filterBtn = document.getElementById("filterBtn");
const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const todoTable = document.getElementById("todoTable");

let todos = [];

function renderTodos(list) {
  todoTable.innerHTML = "";

  if (list.length === 0) {
    todoTable.innerHTML = `<tr><td colspan="4">No task found 🥺</td></tr>`;
    return;
  }

  list.forEach((todo, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${todo.text}</td>
            <td>${todo.date}</td>
            <td>${todo.done ? "✅" : "❌"}</td>
            <td>
                <button class="toggle-btn" data-index="${index}">✔</button>
                <button class="delete-btn" data-index="${index}">🗑️</button>
            </td>
        `;
    todoTable.appendChild(row);
  });

  // Tambahkan event listener untuk tombol yang baru dibuat
  document.querySelectorAll(".toggle-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      const index = event.target.dataset.index;
      todos[index].done = !todos[index].done;
      renderTodos(todos);
    });
  });

  document.querySelectorAll(".delete-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      const index = event.target.dataset.index;
      todos.splice(index, 1);
      renderTodos(todos);
    });
  });
}

function addTodo() {
  const text = todoInput.value.trim();
  const date = dateInput.value;

  if (text === "" || date === "") {
    alert("Please fill in both fields!");
    return;
  }

  todos.push({ text, date, done: false });
  todoInput.value = "";
  dateInput.value = "";
  renderTodos(todos);
}

function filterTodos() {
  const date = dateInput.value;
  if (!date) {
    renderTodos(todos);
    return;
  }

  const filtered = todos.filter((todo) => todo.date === date);
  renderTodos(filtered);
}

// Event Listeners utama
// Tambahkan event listener startBtn di luar DOMContentLoaded
startBtn.addEventListener("click", () => {
  welcomePage.classList.remove("active");
  todoPage.classList.add("active");
});

backBtn.addEventListener("click", () => {
    todoPage.classList.remove("active");
    welcomePage.classList.add("active");
});

document.addEventListener("DOMContentLoaded", function () {
  addBtn.addEventListener("click", addTodo);
  filterBtn.addEventListener("click", filterTodos);

  renderTodos(todos);
});