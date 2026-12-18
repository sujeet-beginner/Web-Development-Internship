// Get HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterTasks = document.getElementById("filterTasks");
const loadTipsButton = document.getElementById("loadTips");
const tipsContainer = document.getElementById("tipsContainer");
const taskCounter = document.getElementById("taskCounter");
const taskProgress = document.getElementById("taskProgress");
const clearTasksButton = document.getElementById("clearTasks");
const completionMessage = document.getElementById("completionMessage");
const formMessage = document.getElementById("formMessage");



// Clear the form message when the user starts typing
taskInput.addEventListener("input", function() {
    formMessage.textContent = "";
});

// Store all study tasks
let tasks = [];

// Display and filter study tasks
function displayTasks() {
    taskList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();
    const filterValue = filterTasks.value;

    const filteredTasks = tasks.filter(function(task) {
        const matchesSearch = task.text.toLowerCase().includes(searchText);

        const matchesFilter =
            filterValue === "all" ||
            (filterValue === "completed" && task.completed) ||
            (filterValue === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    filteredTasks.forEach(function(task) {
        const li = document.createElement("li");

        li.textContent = task.text;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.addEventListener("click", function() {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        const deleteButton = document.createElement("button");
        // Create an edit button
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function(event) {
            event.stopPropagation();

            const updatedTask = prompt("Edit your study task:", task.text);

            if (updatedTask !== null && updatedTask.trim() !== "") {
                task.text = updatedTask.trim();

             saveTasks();
             displayTasks();
            }
        });

        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", function(event) {
            event.stopPropagation();

            tasks = tasks.filter(function(item) {
                return item !== task;
            });

            saveTasks();
            displayTasks();
        });

        li.appendChild(editButton);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });

    // Update completed task counter
    const completedCount = tasks.filter(function(task) {
        return task.completed;
    }).length;

    taskCounter.textContent =
       "Completed: " + completedCount + " / " + tasks.length;

    // Calculate task completion percentage
    const progress = tasks.length === 0
        ? 0
        : Math.round((completedCount / tasks.length) * 100);

    taskProgress.textContent = "Progress: " + progress + "%";

    // Show a message when all tasks are completed
    if (tasks.length > 0 && completedCount === tasks.length) {
        completionMessage.textContent =
          "Congratulations! You completed all your study tasks!";
    } else {
        completionMessage.textContent = "";
    }
}

// Add a new study task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newTask = taskInput.value.trim();

   if (newTask === "") {
       formMessage.textContent = "Please enter a study task.";
       return;
   }

   formMessage.textContent = "Task added successfully!";

    tasks.push({
       text: newTask,
       completed: false
    });

    saveTasks();

    displayTasks();

    taskInput.value = "";
});

// Search for study tasks
searchInput.addEventListener("input", function() {
    displayTasks();
});



// Filter study tasks
filterTasks.addEventListener("change", function() {
    displayTasks();
});



// Save tasks in the browser
function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

// Load saved tasks from the browser
function loadTasks() {
    const savedTasks = localStorage.getItem("studyTasks");

    if (savedTasks !== null) {
        tasks = JSON.parse(savedTasks);
    }

    displayTasks();
}

// Load saved tasks when the page starts
loadTasks();

// Fetch study tips from an API
async function loadStudyTips() {
    try {
        tipsContainer.textContent = "Loading study tips...";

        const response = await fetch("https://dummyjson.com/quotes/random");
        if (!response.ok) {
            throw new Error("Failed to fetch study tips");
        }

        const data = await response.json();

        tipsContainer.textContent = data.quote;

    } catch (error) {
        tipsContainer.textContent = "Sorry, we could not load study tips.";
    }
}

// Load study tips when the button is clicked
loadTipsButton.addEventListener("click", loadStudyTips);


// Clear all study tasks
clearTasksButton.addEventListener("click", function() {
    const confirmClear = confirm("Are you sure you want to delete all tasks?");

    if (confirmClear) {
        tasks = [];

        saveTasks();

        displayTasks();
    }
});
