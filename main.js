let input = document.querySelector(".input")
let submit = document.querySelector(".add")
let tasksDiv = document.querySelector(".tasks")

let arrOfTask = []

if (localStorage.getItem("tasks")) {
    arrOfTask = JSON.parse(localStorage.getItem("tasks"))
}
getDateFromLocal()
submit.onclick = function () {
    if (input.value !== '') {
        addTask(input.value)
        input.value = ''
    }
}
tasksDiv.addEventListener("click", (e) => {
    if (e.target.classList.contains("del")) {
        deleteTaskWith(e.target.parentElement.getAttribute("data-id"));
        e.target.parentElement.remove();
    }
    if (e.target.classList.contains("task")) {
        toggleStatusTaskWith(e.target.getAttribute("data-id"));
        e.target.classList.toggle("done");
    }
});
function addTask(taskText) {
    const task = {
        id: Date.now(),
        title: taskText,
        completed: false
    };
    arrOfTask.push(task)
    addElToPage(arrOfTask)
    addDateToLocal(arrOfTask)

}
function addElToPage(arrOfTask) {
    tasksDiv.innerHTML = "";
    arrOfTask.forEach(task => {
        let div = document.createElement('div')
        div.className = "task";
        if (task.completed == true) {
            div.className = "task done";
        }
        div.setAttribute('data-id', task.id)
        div.appendChild(document.createTextNode(task.title))
        let span = document.createElement('span')
        span.className = "del";
        span.appendChild(document.createTextNode("Delete"))
        div.appendChild(span)
        
        tasksDiv.appendChild(div)
    });
}
function addDateToLocal(arrOfTask) {
    window.localStorage.setItem("tasks", JSON.stringify(arrOfTask))
}
function getDateFromLocal(arrOfTask) {
    let date = window.localStorage.getItem("tasks")
    if (date) {
        let tasks = JSON.parse(date)
        addElToPage(tasks)
    }
}
function deleteTaskWith(taskId){
    arrOfTask=arrOfTask.filter((task)=>task.id!=taskId)
    addDateToLocal(arrOfTask)
}
function toggleStatusTaskWith(taskId) {
    for (let i = 0; i < arrOfTask.length; i++) {
        if (arrOfTask[i].id == taskId) {
            arrOfTask[i].completed == false ? (arrOfTask[i].completed = true) : (arrOfTask[i].completed = false);
        }
    }
    addDateToLocal(arrOfTask);
}
// Update date and time
function updateDateTime() {
    const dateElement = document.getElementById('date');
    const timeElement = document.getElementById('time');

    const now = new Date();

    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };

    dateElement.textContent = now.toLocaleDateString('en-US', dateOptions);
    timeElement.textContent = now.toLocaleTimeString('en-US', timeOptions);
}

// Update on page load
updateDateTime();

// Update every second
setInterval(updateDateTime, 1000);