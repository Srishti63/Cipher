const BASE_URL = import.meta.env.VITE_API_URL;

/* ---------------- Common Request Helper ---------------- */

async function request(url, options = {}) {
  const response = await fetch(`${BASE_URL}${url}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Something went wrong");
  }

  return data.data;
}

/* ---------------- Get Dashboard Tasks ---------------- */

export async function getTasks() {
  return request("/taskboard");
}

/* ---------------- Create Task ---------------- */

export async function createTask(title, dueDate, subtasks) {
  return request("/taskboard/createTask", {
    method: "POST",
    body: JSON.stringify({
      title,
      dueDate,
      subtasks,
    }),
  });
}

/* ---------------- Complete Subtask ---------------- */

export async function completeSubtask(id) {
  return request(`/taskboard/completeSubtask/${id}`, {
    method: "PUT",
  });
}

/* ---------------- Delete Task ---------------- */

export async function deleteTask(id) {
  await request(`/taskboard/deleteTask/${id}`, {
    method: "DELETE",
  });
}