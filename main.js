const h = document.querySelector(".times")
const date = document.querySelector(".years")
const myform = document.querySelector(".myform")
const tbody = document.querySelector("tbody")

let data = JSON.parse(localStorage.getItem("data")) || []

function getTime() {
    const d = new Date()
    return d.toLocaleString()
}

setInterval(() => {
    const d = new Date()
    h.textContent = d.toLocaleTimeString()
    date.textContent = d.toDateString()
}, 1000)


function render() {
    tbody.innerHTML = ""
    data.forEach((item, index) => {
        tbody.innerHTML += `
        <tr>
            <td>${item.text}</td>
            <td>
                <button class="btn21" onclick="editTodo(${index})">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button class="btn21" onclick="deleteTodo(${index})">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
            <td>${item.time}</td>
        </tr>`
    })
}
render()


myform.addEventListener("submit", (e) => {
    e.preventDefault()

    const newTodo = {
        text: myform.t.value,
        time: getTime()
    }

    data.push(newTodo)
    localStorage.setItem("data", JSON.stringify(data))
    myform.reset()
    render()
})

function deleteTodo(index) {
    data.splice(index, 1)
    localStorage.setItem("data", JSON.stringify(data))
    render()
}
const x = document.querySelector(".x")
const myform1 = document.querySelector(".myform1")
x.addEventListener("click", () => {
    logincontainer.classList.add("hide")
})
const logincontainer = document.querySelector(".login-container")
function editTodo(index) {
    logincontainer.classList.remove("hide")
    myform1.addEventListener("submit",()=>{
        const rene=myform1.user.value
        data[index].text = rene
        localStorage.setItem("data", JSON.stringify(data))
        render()
    })
}


