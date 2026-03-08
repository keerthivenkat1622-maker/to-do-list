const form = document.querySelector(".input-area");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyImg = document.querySelector(".empty-img");

form.addEventListener("submit", (e) => {
    e.preventDefault();
   
    const taskText = input.value.trim();
    if (taskText === "") return;
    addTask(taskText);
    input.value = "";
    toggleEmpty();
});

function addTask(text) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;

    const btn = document.createElement("button");
    btn.className = "delete-btn";
    btn.innerHTML = '<i class="fa-solid fa-trash"></i>';

    span.addEventListener("click", () => {
        li.classList.toggle("success");
    });

    btn.addEventListener("click", () => {
        li.remove();
        toggleEmpty();
    });

    li.appendChild(span);
    li.appendChild(btn);
    taskList.appendChild(li);
}

function toggleEmpty() {
    emptyImg.style.display =
        taskList.children.length === 0 ? "block" : "none";
}

toggleEmpty();