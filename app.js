const task = document.getElementById("newTask");
const form = document.getElementById("form");
const noTask = document.querySelector(".no-task");
const clear = document.getElementById("clear");
const taskArea = document.querySelector(".task");
const total = document.getElementById("total");
const complete = document.getElementById("completed");
const del = document.getElementById("delBtn");
const edit = document.getElementById("editBtn");
const editBox = document.querySelector(".edit");
const editTask = document.getElementById("editTask");
const editForm = document.getElementById("editForm");
const modal = document.querySelector(".modal");

const storage_key = "task_storage"
let oldTask = getTask()

render(oldTask)
//input,validation
//รับข้อมูลจาก userและตรวจสอบความถูกต้อง
form.addEventListener('submit', (e) => {
    e.preventDefault()
    const newTask = task.value.trim()

    if (newTask === "") {
        alert("Please enter a task!")
        return
    }

    oldTask.push({
        newTask,
        "check": false
    })

    saveTask(oldTask)
    render(oldTask)

    task.value = ""


})



//process

//ดึงlocal storage เก่าออกมาอัพเดต
function getTask() {
    const tasks = localStorage.getItem(storage_key)

    if (!tasks || tasks == undefined) {
        return []
    }

    try {
        const parse = JSON.parse(tasks)
        return Array.isArray(parse) ? parse : []
    } catch {
        return []
    }

}

// นำข้อมูลใหม่เก็บใส่ array

// เก็บ array ลงlocal storage
function saveTask(tasks) {
    localStorage.setItem(storage_key, JSON.stringify(tasks))
}

// นำarrayไปวนลูปสร้างelement
function render(tasks) {
    let count = 0
    noTask.classList.add("hidden")
    taskArea.querySelectorAll(".taskBox").forEach((e) => e.remove())
    if (tasks.length === 0) {
        noTask.classList.remove("hidden")
        total.innerText = `Total ${tasks.length} task`
        complete.innerText = `Completed: ${count}`
        return
    }


    tasks.forEach((e, index) => {
        const taskBox = document.createElement('div')
        taskBox.className = "taskBox"

        const box1 = document.createElement('div')
        const checkBtn = document.createElement('button')
        const icon = document.createElement('i')
        const text = document.createElement('span')
        icon.className = e.check ? "fa-regular fa-square-check" : "fa-regular fa-square"
        text.append(e.newTask)
        checkBtn.append(icon)
        checkBtn.addEventListener('click', () => {
            e.check = !e.check
            saveTask(tasks)
            render(tasks)
        })


        box1.append(checkBtn, text)
        box1.className = "box1"


        const box2 = document.createElement('div')
        const delBtn = document.createElement('button')
        const editBtn = document.createElement('button')
        delBtn.innerText = "X"
        editBtn.innerText = "✎"
        delBtn.setAttribute('id', 'delBtn')
        editBtn.setAttribute('id', 'editBtn')

        delBtn.addEventListener('click', () => {
            tasks.splice(index, 1)
            saveTask(tasks)
            render(tasks)
        })

        
        editBtn.addEventListener('click', () => {
            boxIndex = index
            modal.classList.add("show")
        })





        box2.append(delBtn, editBtn)
        box2.className = "box2"

        taskBox.append(box1, box2)
        taskArea.appendChild(taskBox)

        if (e.check) {
            box1.classList.add("dash")
        } else {
            box1.classList.remove("dash")
        }

        if (e.check) {
            count++
            console.log(count)
        }


        total.innerText = `Total ${tasks.length} task`


    });

    complete.innerText = `Completed: ${count}`

}




clear.addEventListener('click', () => {
    oldTask.forEach((e,index) => {
        if(e.check){
            oldTask.splice(index,1)
        }
        console.log(oldTask)
    })
    saveTask(oldTask)
    render(oldTask)
})

let boxIndex = null
editForm.addEventListener('submit', (element) => {
    element.preventDefault()
    if (editTask.value == "" || !editTask) {
        alert("Please enter a task!")
        return
    }

    const editText = editTask.value.trim()
    oldTask[boxIndex].newTask = editText
    modal.classList.remove("show")
    saveTask(oldTask)
    render(oldTask)

})




















