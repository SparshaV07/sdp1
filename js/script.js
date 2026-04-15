const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('todoTasks') || '[]');

function saveTasks() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

function createTaskElement(task, index) {
    const listItem = document.createElement('li');
    listItem.className = 'task-item';
    if (task.done) {
        listItem.classList.add('completed');
    }

    const textLabel = document.createElement('p');
    textLabel.className = 'task-text';
    textLabel.textContent = task.text;
    textLabel.title = 'Click to toggle complete';
    textLabel.addEventListener('click', () => toggleTaskCompletion(index));

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.className = 'icon-button';
    editButton.innerHTML = '✎';
    editButton.title = 'Edit task';
    editButton.addEventListener('click', () => editTask(index));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'icon-button delete';
    deleteButton.innerHTML = '🗑';
    deleteButton.title = 'Delete task';
    deleteButton.addEventListener('click', () => deleteTask(index));

    actions.append(editButton, deleteButton);
    listItem.append(textLabel, actions);
    return listItem;
}

function renderTasks() {
    taskList.innerHTML = '';
    if (tasks.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.className = 'task-item';
        emptyMessage.innerHTML = '<p class="task-text">No tasks yet. Add one above to get started.</p>';
        taskList.appendChild(emptyMessage);
        return;
    }

    tasks.forEach((task, index) => {
        taskList.appendChild(createTaskElement(task, index));
    });
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) {
        taskInput.focus();
        return;
    }

    tasks.push({ text, done: false });
    saveTasks();
    renderTasks();
    taskInput.value = '';
    taskInput.focus();
}

function editTask(index) {
    const currentText = tasks[index].text;
    const updatedText = prompt('Update your task:', currentText);
    if (updatedText === null) {
        return;
    }

    const trimmed = updatedText.trim();
    if (trimmed) {
        tasks[index].text = trimmed;
        saveTasks();
        renderTasks();
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function toggleTaskCompletion(index) {
    tasks[index].done = !tasks[index].done;
    saveTasks();
    renderTasks();
}

addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        addTask();
    }
});

renderTasks();