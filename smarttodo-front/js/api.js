const BASE_URL = "http://localhost:3000/api";

async function request(path, options = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const result = await response.json();

  if (response.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "./login.html";
    throw new Error(result.message || "登录已失效");
  }

  if (!response.ok) {
    throw new Error(result.message || "请求失败");
  }

  return result.data;
}

async function register(username, password, nickname) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ username, password, nickname }),
  });
}

async function login(username, password) {
  const data = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });

  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  return data;
}

async function getProfile() {
  return request("/auth/profile");
}

async function getTodos(status = "all", sort = "createdAt") {
  return request(`/todos?status=${status}&sort=${sort}`);
}

async function createTodo(todo) {
  return request("/todos", {
    method: "POST",
    body: JSON.stringify(todo),
  });
}

async function updateTodo(id, todo) {
  return request(`/todos/${id}`, {
    method: "PUT",
    body: JSON.stringify(todo),
  });
}

async function toggleTodo(id) {
  return request(`/todos/${id}/toggle`, {
    method: "PATCH",
  });
}

async function deleteTodo(id) {
  return request(`/todos/${id}`, {
    method: "DELETE",
  });
}
