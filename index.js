
//the listener waits until the HTML loads to be able to work
document.addEventListener('DOMContentLoaded', () => { 

    const addButton = document.getElementById("addTaskButton");
    const taskInput = document.getElementById("taskInput");
    const taskListContainer = document.getElementById("taskListContainer");

    //array to hold tasks in memory while extension is open
    let tasks = [];
    function loadTasks() {
        //checks if there are tasks in storage other wise loads empty array
        chrome.storage.local.get(['tasks'], (results) => {
            tasks = results.tasks || [];
            renderTasks();
        });
    }
    // Function to save the current tasks array to chrome.storage
    function saveTasks() {
        chrome.storage.local.set({ tasks: tasks });
    }

    // --- UI RENDERING ---

    // Function to render the current list of tasks to the screen
    function renderTasks() {
        // Clear the current list to avoid duplicates
        taskListContainer.innerHTML = '';
        // Create and append a DOM element for each task
        tasks.forEach((taskText, index) => {
            const taskItem = createTaskItem(taskText, index);
            taskListContainer.appendChild(taskItem);
        });
    }

    // Function to create a single task item element
    function createTaskItem(taskText, index) {
        const taskItemDiv = document.createElement('div');
        taskItemDiv.className = 'task-item';
        taskItemDiv.dataset.index = index; // Store the index for easy removal

        const taskTextSpan = document.createElement('span');
        taskTextSpan.textContent = taskText;

        const completeButton = document.createElement('button');
        completeButton.className = 'complete-btn';
        completeButton.textContent = '✓'; // Checkmark symbol

        // Event listener for the complete button
        completeButton.addEventListener('click', () => {
            removeTask(index);
        });

        taskItemDiv.appendChild(taskTextSpan);
        taskItemDiv.appendChild(completeButton);

        return taskItemDiv;
    }

    // --- TASK MANIPULATION ---

    // Function to add a new task
    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') {
            return; // Don't add empty tasks
        }

        // Add the new task to our array
        tasks.push(taskText);
        saveTasks();    // Save the updated array
        renderTasks();  // Re-render the entire list

        taskInput.value = '';
        taskInput.focus();
    }

    // Function to remove a task
    function removeTask(index) {
        // Remove one item at the specified index from our array
        tasks.splice(index, 1);
        saveTasks();    // Save the updated array
        renderTasks();  // Re-render the entire list
    }

    // --- INITIALIZATION ---

    // Attach event listeners
    addTaskButton.addEventListener('click', addTask);
    taskInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    // Load tasks when the popup is opened
    loadTasks();
});
//just added 