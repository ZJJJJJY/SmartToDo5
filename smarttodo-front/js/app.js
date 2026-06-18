const priorityText = {
  1: "高",
  2: "中",
  3: "低",
};

let todos = [];
let currentFilter = "all";

function getVisibleTodos() {
  if (currentFilter === "active") {
    return todos.filter((todo) => !todo.completed);
  }

  if (currentFilter === "completed") {
    return todos.filter((todo) => todo.completed);
  }

  return todos;
}

function renderTodos() {
  const list = document.querySelector("#todoList");
  const summary = document.querySelector("#summaryText");
  if (!list || !summary) return;

  const visibleTodos = getVisibleTodos();

  if (visibleTodos.length === 0) {
    list.innerHTML = `<article class="todo-row"><strong class="todo-title">暂无任务</strong><span class="badge">开始添加</span></article>`;
  } else {
    list.innerHTML = visibleTodos
      .map(
        (todo) => `
      <article class="todo-row ${todo.completed ? "completed" : ""}" data-id="${todo.id}">
        <button class="check" type="button" aria-label="切换完成状态"></button>
        <strong class="todo-title">${todo.title}</strong>
        <span class="badge">${priorityText[todo.priority] || "中"}优先级</span>
      </article>
    `,
      )
      .join("");
  }

  const activeCount = todos.filter((todo) => !todo.completed).length;
  summary.textContent = `${activeCount} 项待办`;
}

async function loadTodos() {
  try {
    todos = await getTodos(currentFilter, "createdAt");
    renderTodos();
  } catch (error) {
    alert(error.message);
  }
}

function setupUserNav() {
  const avatar = document.querySelector("#userAvatar");
  const name = document.querySelector("#userName");
  if (!avatar || !name) return;

  const savedUser = localStorage.getItem("user");
  if (!savedUser) return;

  try {
    const user = JSON.parse(savedUser);
    const displayName = user.nickname || user.username || "用户";
    name.textContent = displayName;
    avatar.textContent = displayName.trim().charAt(0).toUpperCase();
  } catch (error) {
    name.textContent = "用户";
    avatar.textContent = "U";
  }
}

function setupDashboard() {
  const addButton = document.querySelector("#addTodo");
  const todoInput = document.querySelector("#todoInput");
  const priorityInput = document.querySelector("#priorityInput");
  const list = document.querySelector("#todoList");
  const filters = document.querySelectorAll(".filters button");

  if (!addButton || !todoInput || !priorityInput || !list) return;

  addButton.addEventListener("click", async (event) => {
    event.preventDefault();

    const title = todoInput.value.trim();
    if (!title) return;

    try {
      await createTodo({
        title,
        priority: Number(priorityInput.value),
      });

      todoInput.value = "";
      await loadTodos();
    } catch (error) {
      alert(error.message);
    }
  });

  list.addEventListener("click", async (event) => {
    if (!event.target.classList.contains("check")) return;

    const row = event.target.closest(".todo-row");
    const id = row.dataset.id;
    if (!id) return;

    try {
      await toggleTodo(id);
      await loadTodos();
    } catch (error) {
      alert(error.message);
    }
  });

  filters.forEach((button) => {
    button.addEventListener("click", async () => {
      filters.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      currentFilter = button.dataset.filter;
      await loadTodos();
    });
  });

  loadTodos();
}

function setupAuth() {
  const loginForm = document.querySelector("#loginForm");
  const registerForm = document.querySelector("#registerForm");

  loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(loginForm);
    const username = formData.get("username").trim();
    const password = formData.get("password");

    try {
      await login(username, password);
      window.location.href = "./dashboard.html";
    } catch (error) {
      alert(error.message);
    }
  });

  registerForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(registerForm);
    const username = formData.get("username").trim();
    const nickname = formData.get("nickname").trim();
    const password = formData.get("password");

    try {
      await register(username, password, nickname);
      await login(username, password);
      window.location.href = "./dashboard.html";
    } catch (error) {
      alert(error.message);
    }
  });
}

setupUserNav();
setupDashboard();
setupAuth();

