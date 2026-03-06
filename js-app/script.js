const taskForm = document.getElementById('task-form');
const newTaskInput = document.getElementById('new-task');
const tasksList = document.getElementById('tasks');

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    tasksList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task;
        tasksList.appendChild(li);
    });
}

taskForm.addEventListener('submit', e => {
    e.preventDefault();
    const task = newTaskInput.value.trim();
    if (task) {
        tasks.push(task);
        saveTasks();
        renderTasks();
        newTaskInput.value = '';
    }
});

// initial render
renderTasks();