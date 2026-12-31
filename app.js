
let tasks = [];

const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");
const filters = document.querySelector(".filters");
const clearCompleted = document.getElementById("clearCompleted");

let currentFilter = "all";

// Load tasks
function load() {
    try {
        const savedTasks = JSON.parse(localStorage.getItem("tasks"));
        return Array.isArray(savedTasks) ? savedTasks : [];
    } catch (error) {
        return [];
    }
}

// Save tasks
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function render() {
    list.innerHTML = "";

    let visibleTasks = tasks.filter(function(task) {
        if (currentFilter === "active") return !task.done;
        if (currentFilter === "done") return task.done;
        return true;
    });

    visibleTasks.forEach(function(task) {
        const li = document.createElement("li");
        li.dataset.id = task.id;

        if (task.done) {
            li.classList.add("done");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.dataset.action = "toggle";

        const label = document.createElement("span");
        label.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";

        li.append(checkbox, label, deleteButton);
        list.append(li);
    });

    const remaining = tasks.filter(function(task) {
        return !task.done;
    }).length;

    count.textContent = remaining + " tasks left";

    // Highlight selected filter
    filters.querySelectorAll("button").forEach(function(button) {
        button.classList.toggle(
            "active-filter",
            button.dataset.filter === currentFilter
        );
    });
}

// Add task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") return;

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";
    save();
    render();
});

// Complete or delete task
list.addEventListener("click", function(event) {
    const action = event.target.dataset.action;

    if (!action) return;

    const li = event.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });
    }

    if (action === "toggle") {
        tasks.forEach(function(task) {
            if (task.id === id) {
                task.done = !task.done;
            }
        });
    }

    save();
    render();
});

// Filter tasks
filters.addEventListener("click", function(event) {
    const selectedFilter = event.target.dataset.filter;

    if (!selectedFilter) return;

    currentFilter = selectedFilter;
    render();
});

// Clear completed tasks
clearCompleted.addEventListener("click", function() {
    tasks = tasks.filter(function(task) {
        return !task.done;
    });

    save();
    render();
});

// Start application
tasks = load();
render();
