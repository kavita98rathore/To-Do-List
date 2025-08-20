// Load from local storage
window.onload = () => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    savedTasks.forEach(task => createTask(task.text, task.done));
  };
  
  function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();
    if (!taskText) return;
    createTask(taskText);
    input.value = "";
  }
  
  function createTask(text, isDone = false) {
    const li = document.createElement("li");
    li.textContent = text;
    if (isDone) li.classList.add("done");
  
    li.addEventListener("click", () => {
      li.classList.toggle("done");
      saveTasks();
    });
  
    const delBtn = document.createElement("button");
    delBtn.textContent = "✖";
    delBtn.className = "delete-btn";
    delBtn.onclick = (e) => {
      e.stopPropagation();
      li.remove();
      saveTasks();
    };
  
    li.appendChild(delBtn);
    document.getElementById("taskList").appendChild(li);
    saveTasks();
  }
  
  function saveTasks() {
    const listItems = document.querySelectorAll('#taskList li');
    const tasks = [];
    listItems.forEach(li => {
      const text = li.firstChild.textContent;
      const done = li.classList.contains('done');
      tasks.push({ text, done });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
  
  function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
  }
  