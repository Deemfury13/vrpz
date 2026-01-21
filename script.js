let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskList = document.getElementById('taskList');
const addTaskBtn = document.getElementById('addTaskBtn');
const filterBtns = document.querySelectorAll('.filter-btn');

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks(filter = 'all') {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        if(filter === 'active' && task.completed) return;
        if(filter === 'completed' && !task.completed) return;

        const li = document.createElement('li');
        li.className = 'task-item';
        if(task.completed) li.classList.add('completed');

        li.innerHTML = `
            <div>
                <strong>${task.title}</strong> - ${task.description} <br>
                <small>Термін: ${task.dueDate} | Пріоритет: ${task.priority}</small>
            </div>
            <div>
                <button class="complete-btn">${task.completed ? 'Відновити' : 'Виконано'}</button>
                <button class="edit-btn">Редагувати</button>
                <button class="delete-btn">Видалити</button>
            </div>
        `;

        li.querySelector('.complete-btn').addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks(getActiveFilter());
        });

        li.querySelector('.edit-btn').addEventListener('click', () => editTask(index));
        li.querySelector('.delete-btn').addEventListener('click', () => {
            tasks.splice(index,1);
            saveTasks();
            renderTasks(getActiveFilter());
        });

        taskList.appendChild(li);
    });
}

function addTask() {
    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const dueDate = document.getElementById('taskDueDate').value;
    const priority = document.getElementById('taskPriority').value;

    if(title === '' || description === '' || dueDate === '') {
        alert('Будь ласка, заповніть всі поля!');
        return;
    }

    tasks.push({title, description, dueDate, priority, completed: false});
    saveTasks();
    renderTasks(getActiveFilter());

    document.getElementById('taskTitle').value = '';
    document.getElementById('taskDescription').value = '';
    document.getElementById('taskDueDate').value = '';
}

function editTask(index) {
    const task = tasks[index];
    const newTitle = prompt('Редагувати назву', task.title);
    const newDescription = prompt('Редагувати опис', task.description);
    const newDueDate = prompt('Редагувати термін', task.dueDate);
    const newPriority = prompt('Редагувати пріоритет (Низький, Середній, Високий)', task.priority);

    if(newTitle && newDescription && newDueDate && newPriority) {
        tasks[index] = {...task, title: newTitle, description: newDescription, dueDate: newDueDate, priority: newPriority};
        saveTasks();
        renderTasks(getActiveFilter());
    }
}

function getActiveFilter() {
    return document.querySelector('.filter-btn.active').dataset.filter;
}

addTaskBtn.addEventListener('click', addTask);

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTasks(btn.dataset.filter);
    });
});

renderTasks();
