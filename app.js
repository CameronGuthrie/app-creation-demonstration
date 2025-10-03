/**
 * @file Manages the functionality of a simple to-do list application.
 * @author GitHub Copilot
 */

/**
 * Creates a new task list item element.
 * @param {object} task - The task object.
 * @param {string} task.text - The text of the task.
 * @param {boolean} task.completed - The completion status of the task.
 * @returns {HTMLLIElement} The created list item element.
 */
function createTaskElement(task) {
    // Create a new list item
    const listItem = document.createElement('li');
    // Create a span for the task text
    const taskText = document.createElement('span');
    taskText.textContent = task.text;
    listItem.appendChild(taskText);

    // If the task is completed, add the 'completed' class
    if (task.completed) {
        listItem.classList.add('completed');
    }

    const buttonContainer = document.createElement('div');

    // Create an update button for the task
    const updateButton = document.createElement('button');
    updateButton.textContent = 'Update';
    updateButton.classList.add('update-button');
    updateButton.addEventListener('click', function (e) {
        e.stopPropagation(); // Prevent li click event from firing
        if (taskText.isContentEditable) {
            taskText.contentEditable = 'false';
            updateButton.textContent = 'Update';
            taskText.style.border = 'none';
            saveTasks();
        } else {
            taskText.contentEditable = 'true';
            updateButton.textContent = 'Save';
            taskText.style.border = '1px solid #ccc';
            taskText.focus();
        }
    });

    // Create a delete button for the task
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.classList.add('delete-button');
    // Add a click event listener to the delete button to remove the task
    deleteButton.addEventListener('click', function(e) {
        e.stopPropagation(); // Prevent li click event from firing
        listItem.parentElement.removeChild(listItem);
        saveTasks();
    });

    // Add a click event listener to the list item to toggle the 'completed' class
    listItem.addEventListener('click', function() {
        listItem.classList.toggle('completed');
        saveTasks();
    });

    buttonContainer.appendChild(updateButton);
    buttonContainer.appendChild(deleteButton);
    // Append the delete button to the list item
    listItem.appendChild(buttonContainer);
    // Return the created list item
    return listItem;
}

/**
 * Loads tasks from local storage when the page loads.
 */
window.onload = function() {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const taskList = document.getElementById('taskList');

    savedTasks.forEach(function(task) {
        const listItem = createTaskElement(task);
        taskList.appendChild(listItem);
    });
};

/**
 * Adds a click event listener to the "Add Task" button to add a new task.
 */
document.getElementById('addTaskButton').addEventListener('click', function() {
    // Get the value from the input field
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    // If the input is not empty, add the task to the list
    if (taskText) {
        const taskList = document.getElementById('taskList');
        const task = { text: taskText, completed: false };
        const listItem = createTaskElement(task);
        taskList.appendChild(listItem);
        taskInput.value = '';
        saveTasks();
    }
});

/**
 * Saves the current list of tasks to local storage.
 */
function saveTasks() {
    const tasks = [];
    const taskList = document.getElementById('taskList');
    const listItems = taskList.getElementsByTagName('li');

    for (let i = 0; i < listItems.length; i++) {
        const listItem = listItems[i];
        tasks.push({
            text: listItem.firstChild.textContent,
            completed: listItem.classList.contains('completed')
        });
    }

    localStorage.setItem('tasks', JSON.stringify(tasks));
}
