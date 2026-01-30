const startBtn = document.querySelector("#start-btn");
const addBtn = document.querySelector("#add-btn");
const inp = document.querySelector("#tasks");
const ul = document.querySelector("#task-list");
const landingPage = document.querySelector("#landing-page");
const todoContainer = document.querySelector("#todo-container");

// Switch Screens
startBtn.addEventListener("click", () => {
    landingPage.classList.add("hidden");
    todoContainer.classList.remove("hidden");
});

// Add Task
addBtn.addEventListener("click", () => {
    const text = inp.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    
    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("task-checkbox");

    // Text Span
    const span = document.createElement("span");
    span.innerText = text;
    span.classList.add("task-text");

    // Delete Button
    const delBtn = document.createElement("button");
    delBtn.innerText = "X";
    delBtn.classList.add("delete-btn");

    // Event: Toggle Line-through
    checkbox.addEventListener("change", function() {
        span.classList.toggle("completed", this.checked);
    });

    // Event: Delete Task
    delBtn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);
    ul.appendChild(li);

    inp.value = ""; 
});