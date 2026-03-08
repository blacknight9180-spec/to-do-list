// ========================
// ✅ Part 1: Select Elements from the DOM
// ========================
let input = document.getElementById("todo-input");
let submit = document.querySelector(".add-btn");
let todoListDiv = document.querySelector(".todo-list");

// TODO: add variable named clearAllBtn using querySelector to select the ".clear-btn" element
let clearAllBtn = document.querySelector(".clear-btn");
// TODO: add variable named controls using querySelector to select the ".controls" element
let controls = document.querySelector(".controls");
// TODO: add variable named pendingTodos using getElementById to select the "pending" element
let pendingTodos = document.getElementById("pending");
// TODO: add variable named completedTodos using getElementById to select the "completed" element
let completedTodos = document.getElementById("completed");
// TODO: add variable named allTodos using getElementById to select the "all" element
let allTodos = document.getElementById("all");
// TODO: add variable named alert using querySelector to select the ".alert" element
let alertEl = document.querySelector(".alert");
// TODO: add variable named counter using getElementById to select the "counter" element
let counter = document.getElementById("counter");

// ========================
// ✅ Part 2: Define Variables for State
// ========================
// TODO: add variable named countLeft and set it to 0
let countLeft = 0;
// TODO: add variable named countCompleted and set it to 0
let countCompleted = 0;
// TODO: add variable named todosArray and set it to an empty array
let todosArray = [];

// ========================
// ✅ Part 3: Load Saved Todos from Local Storage
// ========================
getTodosDataFromLocalStorage();

// ========================
// ✅ Part 4: Add or Update a Todo when Button Clicked
// ========================
function handleSubmit() {
    // TODO: create variable named inputValue and set it to the trimmed value of the input element
    let inputValue = input.value.trim();
    // TODO: check if inputValue is an empty string, or if it contains HTML tags using the isHTML function. If either is true, display an alert and return from the function.
    if (inputValue == "") {
        // TODO: call displayAlert function with message "You must enter a task" and type "danger"
        displayAlert("You must enter a task", "danger");
        // Use isHTML function to check if inputValue before
    } else if (isHTML(inputValue)) {
        // TODO: call displayAlert function with message "HTML tags are not allowed" and type "danger"
        displayAlert("HTML tags are not allowed", "danger");
    } else {
        // TODO: create variable named isUpdate and set it to the value of the submit dataset id
        let isUpdate = submit.dataset.id;
        // TODO: check if isUpdate has a value.
        if (isUpdate) {
            // TODO: call editTodoByID function with isUpdate and inputValue as arguments
            editTodoByID(isUpdate, inputValue);
            // TODO: remove the "data-id" attribute from the submit button
            submit.removeAttribute("data-id");
            // TODO: set the innerText of the submit button to "Add"
            submit.innerText = "Add";
            // TODO: call displayAlert function with message "Task updated" and type "success"
            displayAlert("Task updated", "success");
        } else {
            // TODO: call addTodoItem function with inputValue as argument
            addTodoItem(inputValue);
            // TODO: call displayAlert function with message "Task added" and type "success"
            displayAlert("Task added", "success");
        }

        input.value = "";
    }
}

submit.addEventListener("click", handleSubmit);

clearAllBtn.addEventListener("click", function () {
    todosArray = [];
    addTodosDataToLocalStorage(todosArray);
    todoListDiv.innerHTML = "";
    updateCounter();
    displayAlert("All tasks cleared", "danger");
});


// ========================
// ✅ Part 5: Add Todo to Array and Save
// ========================
function addTodoItem(todoTitle) {
    let todoItemObj = {
        id: Date.now(),
        title: todoTitle,
        completed: false
    };

    todosArray.push(todoItemObj);
    addTodoItemToHTML(todoItemObj);
    addTodosDataToLocalStorage(todosArray);
}

// ========================
// ✅ Part 6: Render Todo Item on Page
// ========================
function addTodoItemToHTML(todoItemObj) {
    const todoItem = document.createElement("div");
    todoItem.classList.add("todo-item");
    if (todoItemObj.completed) {
        todoItem.classList.add("completed");
    }

    todoItem.setAttribute("data-id", todoItemObj.id);
    todoItem.innerHTML = `
        <input type="checkbox" ${todoItemObj.completed ? "checked" : ""}>
        <span class="todo-text">${todoItemObj.title}</span>
        <div class="btns">
            <button class="edit">Edit</button>
            <button class="delete">Delete</button>
        </div>
    `;

    todoListDiv.appendChild(todoItem);
    updateCounter();
}

// ========================
// ✅ Part 7: Toggle Completed Checkbox
// ========================
function toggleTodoStatusById(clickedCheckbox) {
    let todoItemElement = clickedCheckbox.closest(".todo-item");
    let todoId = Number(todoItemElement.dataset.id);
    toggleTodoStatusByIDandTodoItem(todoId, todoItemElement);
}

function toggleTodoStatusByIDandTodoItem(id, todoItemElement) {
    todosArray = todosArray.map(todo => {
        if (todo.id === id) {
            todo.completed = !todo.completed;
            if (todo.completed) {
                todoItemElement.classList.add("completed");
            } else {
                todoItemElement.classList.remove("completed");
            }
        }
        return todo;
    });

    addTodosDataToLocalStorage(todosArray);
    updateCounter();
}

// ========================
// ✅ Part 8: Save Todos to Local Storage
// ========================
function addTodosDataToLocalStorage(todosArray) {
    localStorage.setItem("todos", JSON.stringify(todosArray));
}

// ========================
// ✅ Part 9: Get Todos from Local Storage
// ========================
function getTodosDataFromLocalStorage() {
    let todos = localStorage.getItem("todos");

    if (todos) {
        todosArray = JSON.parse(todos);
        todoListDiv.innerHTML = "";
        todosArray.forEach(todoItemObj => addTodoItemToHTML(todoItemObj));
    }
}

// ========================
// ✅ Part 10: Delete Todo
// ========================
function deleteTodoByID(todoId) {
    todosArray = todosArray.filter(todo => todo.id !== todoId);
    addTodosDataToLocalStorage(todosArray);
    getTodosDataFromLocalStorage();
}

// ========================
// ✅ Part 11: Edit Todo
// ========================
function editTodoByID(id, text) {
    todosArray = todosArray.map(todo => {
        if (todo.id == id) {
            todo.title = text;
        }
        return todo;
    });

    addTodosDataToLocalStorage(todosArray);
    getTodosDataFromLocalStorage();
}

// ========================
// ✅ Part 12: Filter Tabs (All, Pending, Completed)
// ========================
controls.addEventListener("click", (event) => {
    const id = event.target.id;

    document.querySelectorAll(".controls button").forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");

    if (id === "all") {
        showAllTodos();
    } else if (id === "pending") {
        showPendingTodos();
    } else if (id === "completed") {
        showCompletedTodos();
    }
});

function showAllTodos() {
    todoListDiv.innerHTML = "";
    todosArray.forEach(todo => addTodoItemToHTML(todo));
}

function showPendingTodos() {
    todoListDiv.innerHTML = "";
    todosArray.filter(todo => !todo.completed).forEach(todo => addTodoItemToHTML(todo));
}

function showCompletedTodos() {
    todoListDiv.innerHTML = "";
    todosArray.filter(todo => todo.completed).forEach(todo => addTodoItemToHTML(todo));
}

// ========================
// ✅ Part 13: Listen for Edit/Delete/Check Actions
// ========================
todoListDiv.addEventListener("click", (event) => {
    const target = event.target;
    const parent = target.closest(".todo-item");

    if (!parent) return;

    const id = Number(parent.dataset.id);

    if (target.classList.contains("delete")) {
        deleteTodoByID(id);
        displayAlert("Task deleted", "danger");
    }
    else if (target.classList.contains("edit")) {
        input.value = parent.querySelector(".todo-text").textContent;
        submit.innerText = "Update";
        submit.setAttribute("data-id", id);
    }
    else if (target.type === "checkbox") {
        toggleTodoStatusById(target);
    }
});

// ========================
// ✅ Part 14: Display Temporary Alerts
// ========================
function displayAlert(message, type) {
    // TODO: set alert textContent to the message parameter
    alertEl.textContent = message;
    // TODO: add classList `alert-${type}` to the alert element
    alertEl.classList.add(`alert-${type}`);
    // TODO: add classList `show` to the alert element to make it visible
    alertEl.classList.add("show");
    // TODO: use setTimeout to remove the alert after 2 seconds
    setTimeout(() => {
        alertEl.textContent = "";
        alertEl.classList.remove(`alert-${type}`);
        alertEl.classList.remove("show");
    }, 2000);
}

// ========================
// ✅ Part 15: Prevent HTML Tags in Input
// ========================
function isHTML(str) {
    let doc = new DOMParser().parseFromString(str, "text/html");
    return Array.from(doc.body.childNodes).some(node => node.nodeType === 1);
}

// ========================
// ✅ Part 16: Update Task Counter
// ========================
function updateCounter() {
    let completed = todosArray.filter(todo => todo.completed).length;
    let pending = todosArray.length - completed;
    counter.textContent = `${pending} pending | ${completed} completed`;
}

// ========================
// ✅ Part 17: Allow Enter Key to Submit
// ========================
// TODO: add event listener to input to listen for "keyup" event and check if the key is "Enter". If it is, call handleSubmit function.
input.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        handleSubmit();
    }
});