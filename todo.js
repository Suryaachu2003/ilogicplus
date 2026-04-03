document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const totalTasks = document.getElementById('total-tasks');

    let tasks = [];

    const renderTasks = () => {
        taskList.innerHTML = '';
        tasks.forEach((task, index) => {
            const taskItem = document.createElement('li');
            taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
            taskItem.innerHTML = `
                <input type="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
                <span>${task.text}</span>
                <button class="delete-btn" data-index="${index}" aria-label="Delete task">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            taskList.appendChild(taskItem);
        });
        totalTasks.textContent = tasks.length;
    };

    const addTask = () => {
        const text = taskInput.value.trim();
        if (text) {
            tasks.push({ text, completed: false });
            taskInput.value = '';
            renderTasks();
        }
    };

    const toggleTask = (index) => {
        tasks[index].completed = !tasks[index].completed;
        renderTasks();
    };

    const deleteTask = (index, taskItem) => {
        taskItem.classList.add('removing');
        setTimeout(() => {
            tasks.splice(index, 1);
            renderTasks();
        }, 500); // Corresponds to animation duration
    };

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    taskList.addEventListener('click', (e) => {
        if (e.target.type === 'checkbox') {
            toggleTask(e.target.dataset.index);
        }
        const deleteButton = e.target.closest('.delete-btn');
        if (deleteButton) {
            const taskItem = deleteButton.closest('.task-item');
            deleteTask(deleteButton.dataset.index, taskItem);
        }
    });

    renderTasks();
});
