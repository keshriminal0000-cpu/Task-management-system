import "./style.css";

const API = "http://localhost:5000/api/tasks";

interface Task {
  _id: string;
  title: string;
  completed: boolean;
}

const form = document.getElementById("task-form") as HTMLFormElement;
const input = document.getElementById("task-input") as HTMLInputElement;
const list = document.getElementById("task-list") as HTMLUListElement;

async function loadTasks() {
  const res = await fetch(API);
  const tasks: Task[] = await res.json();
  list.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = task.title;
    span.onclick = async () => {
      await fetch(`${API}/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed }),
      });
      loadTasks();
    };

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = async () => {
      await fetch(`${API}/${task._id}`, { method: "DELETE" });
      loadTasks();
    };

    li.append(span, del);
    list.appendChild(li);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: input.value }),
  });
  input.value = "";
  loadTasks();
});

loadTasks();