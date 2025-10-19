const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    showPopup("🌷 Tulis kegiatan dulu ya, cantik!");
    return;
  }

  tasks.push({ text, completed: false });
  taskInput.value = "";
  saveAndRender();
  showPopup("✨ Kegiatan berhasil ditambah!");
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed fade-in" : "fade-in";
    li.textContent = task.text;

    const btnGroup = document.createElement("div");
    btnGroup.className = "btn-group";

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.title = "Tulis ulang";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.title = "Hapus";

    editBtn.onclick = () => editTask(index);
    deleteBtn.onclick = () => deleteTask(index);

    btnGroup.appendChild(editBtn);
    btnGroup.appendChild(deleteBtn);
    li.appendChild(btnGroup);

    li.addEventListener("click", e => {
      if (e.target === editBtn || e.target === deleteBtn) return;
      tasks[index].completed = !tasks[index].completed;
      saveAndRender();
    });

    taskList.appendChild(li);
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveAndRender();
  showPopup("🍓 Kegiatan sudah dihapus!");
}

function editTask(index) {
  const newText = prompt("🎀 Ubah kegiatan kamu:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    saveAndRender();
    showPopup("💖 Kegiatan berhasil diubah!");
  }
}

function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Popup lucu
function showPopup(message) {
  const popup = document.createElement("div");
  popup.className = "popup";
  popup.textContent = message;
  document.body.appendChild(popup);

  setTimeout(() => popup.classList.add("show"), 100);
  setTimeout(() => {
    popup.classList.remove("show");
    setTimeout(() => popup.remove(), 500);
  }, 2000);
}
