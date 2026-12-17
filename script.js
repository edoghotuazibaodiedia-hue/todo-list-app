let items = []
const storageKey = "items"

let editIndex = -1

const allItemContainer = document.getElementById("allItemContainer")
const completedContainer = document.getElementById("completedContainer")

loadItems()

function renderAllItems(){
    allItemContainer.innerHTML = ""
    completedContainer.innerHTML = ""

    const incompleteTask = items.filter(task => {
        return task.completed === false
    })

    for(const[idx, item] of Object.entries(incompleteTask)){
        const itemContainer = document.createElement("div")
        itemContainer.classList.add("items-content")

        const itemContentBox = document.createElement("div")
        itemContentBox.classList.add("itemContent")

        const checkInput = document.createElement("input")
        checkInput.setAttribute("type", "checkbox")
        checkInput.onchange = () => {
            itemTextElement.classList.add("completeText")
            
            setTimeout(() => {
                completeTask(item.id)
            }, 1000);
        }
        
        const itemTextElement = document.createElement("p")
        itemTextElement.textContent = item.text
        itemTextElement.setAttribute("id", "itemTextElement")

        const actionContainer = document.createElement("action-container")
        actionContainer.classList.add("action-container")

        const editIcon = document.createElement("img")
        editIcon.setAttribute("src", "images/square-pen.webp")
        editIcon.onclick = () => editItem(item.id)

        const deleteIcon = document.createElement("img")
        deleteIcon.setAttribute("src", "images/trash.webp")
        deleteIcon.onclick = () => deleteItem(item.id)

        itemContentBox.appendChild(checkInput)
        itemContentBox.appendChild(itemTextElement)

        actionContainer.appendChild(editIcon)
        actionContainer.appendChild(deleteIcon)

        itemContainer.appendChild(itemContentBox)
        itemContainer.appendChild(actionContainer)

        allItemContainer.appendChild(itemContainer)
    }

    // RENDERING COMPLETED TASK

    const completedTask = items.filter(task => {
        return task.completed === true
    });

    for(const task of completedTask){
        const completedContent = document.createElement("div")
        completedContent.classList.add("items-content")

        const completeTextElement = document.createElement("p")
        completeTextElement.textContent = task.text

        const completedBtn = document.createElement("button")
        completedBtn.textContent = "Completed"
        completedBtn.classList.add("completeBtn")

        completedContent.appendChild(completeTextElement)
        completedContent.appendChild(completedBtn)

        completedContainer.appendChild(completedContent)
    }
}

renderAllItems()

function saveItems(){
    const stringItems = JSON.stringify(items)
    localStorage.setItem(storageKey, stringItems)
}

function loadItems(){
    const oldItems = localStorage.getItem(storageKey)

    if(oldItems){
        items = JSON.parse(oldItems)
    }
}

const itemInput = document.getElementById("itemInput")
const addBtn = document.getElementById("addBtn")

const inputForm = document.getElementById("inputContainer")
inputForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const itemValue = itemInput.value.trim()

    if(!itemValue) return

    if(editIndex === -1){

        items.unshift({
            id: Date.now().toString(),
            text: itemValue,
            completed: false,
        })

    } else {

        const currentTask = items[editIndex]

        currentTask.text = itemValue

        editIndex = -1

        addBtn.textContent = "Add"
    }

    inputForm.reset()
    saveItems()
    renderAllItems()
});

// ACTION BLOCK

function deleteItem(itemId){
    const index = items.findIndex(item => item.id === itemId)

    if(index === -1) return
    items.splice(index, 1)

    saveItems()
    renderAllItems()
}

function completeTask(itemId){
    const index = items.findIndex(item => item.id === itemId)
    if(index === -1){
        return
    }
    const currentTask = items[index]    
    currentTask.completed = true
    saveItems()
    loadItems()
    renderAllItems()
}

function editItem(itemId){
    const index = items.findIndex(item => item.id === itemId)

    if(index === -1) return

    const currentTask = items[index]

    editIndex = index

    itemInput.value = currentTask.text
    itemInput.focus()

    addBtn.textContent = "Edit"
}