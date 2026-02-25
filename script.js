document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const taskInput = document.getElementById('brain-dump-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('brain-dump-list');
    const dashboardTitle = document.querySelector('.dashboard-title');

    // Function to add a new task
    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText !== "") {
            const li = document.createElement('li');
            li.className = 'task-item';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';

            // Allow checking off items
            checkbox.addEventListener('change', function() {
                if (this.checked) {
                    li.style.textDecoration = 'line-through';
                    li.style.opacity = '0.6';
                } else {
                    li.style.textDecoration = 'none';
                    li.style.opacity = '1';
                }
            });

            const textSpan = document.createElement('span');
            textSpan.textContent = taskText;

            li.appendChild(checkbox);
            li.appendChild(textSpan);

            // Add to the top of the list
            taskList.prepend(li);

            // Clear input
            taskInput.value = "";
        }
    }

    // Event Listeners
    addTaskBtn.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Editable Title Behavior
    dashboardTitle.addEventListener('blur', () => {
        if (dashboardTitle.textContent.trim() === "") {
            dashboardTitle.textContent = "Personal Dashboard";
        }
    });

    // Dynamic Greeting (Console only for now, or could append to title)
    const hour = new Date().getHours();
    let greeting = "Good Morning";
    if (hour >= 12 && hour < 18) greeting = "Good Afternoon";
    else if (hour >= 18) greeting = "Good Evening";

    console.log(`${greeting}! Ready to plan?`);
});
