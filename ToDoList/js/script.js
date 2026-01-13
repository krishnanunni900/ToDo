// Get DOM elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Add event listener to add task button
addTaskBtn.addEventListener('click', addTask);

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create list item
    const li = document.createElement('li');
    li.className = 'task-item';

    // Create task text span
    const taskSpan = document.createElement('span');
    taskSpan.className = 'task-text';
    const now = new Date();
    const dateTime = now.toLocaleString();
    taskSpan.innerHTML = `<strong>${taskText}</strong><br><small class="text-muted">${dateTime}</small>`;

    // Create toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'btn btn-sm btn-success';
    toggleBtn.textContent = 'Complete';
    toggleBtn.addEventListener('click', () => toggleTask(li));

    // Create edit button
    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-sm btn-warning';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => editTask(li, taskSpan));

    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-sm btn-danger';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTask(li));

    // Append elements to list item
    li.appendChild(taskSpan);
    li.appendChild(toggleBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    // Append list item to task list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = '';
}

// Function to toggle task completion
function toggleTask(li) {
    li.classList.toggle('completed');
    const toggleBtn = li.querySelector('.btn-success');
    toggleBtn.textContent = li.classList.contains('completed') ? 'Undo' : 'Complete';
}

// Function to edit a task
function editTask(li, taskSpan) {
    const currentText = taskSpan.querySelector('strong').textContent;
    const newText = prompt('Edit task:', currentText);
    if (newText !== null && newText.trim() !== '') {
        const dateTime = taskSpan.querySelector('small').textContent;
        taskSpan.innerHTML = `<strong>${newText.trim()}</strong><br><small class="text-muted">${dateTime}</small>`;
    }
}

// Function to delete a task
function deleteTask(li) {
    taskList.removeChild(li);
}
