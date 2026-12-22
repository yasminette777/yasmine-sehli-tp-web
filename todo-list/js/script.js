
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = [];

function updateTaskCount() {
    const remainingTasks = tasks.filter(task => !task.completed).length;

    taskCount.textContent = remainingTasks + " tâche(s) restante(s)";

    emptyMessage.style.display = tasks.length === 0 ? "block" : "none";
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Veuillez écrire une tâche !");
        return;
    }

    const task = {
        text: taskText,
        completed: false
    };

    tasks.push(task);

    displayTasks();

    taskInput.value = "";
}

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            tasks[index].completed = checkbox.checked;
            displayTasks();
        });

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
            span.style.color = "#999";
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    updateTaskCount();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

updateTaskCount();
