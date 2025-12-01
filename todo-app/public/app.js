const todoForm = document.getElementById('todo-form');
const todoList = document.getElementById('todo-list');
const addbtn = document.getElementById('add-btn');
const todoInput = document.getElementById('todo-input');
const todoDesc = document.getElementById('todo-desc');
const BASE_URL = 'http://localhost:3000';
let isListEmpty = true;


document.addEventListener("DOMContentLoaded", loadTodos);

function showLoading() {
    todoList.innerHTML = `<p>Loading...</p>`;
}

function hideLoading() {
    todoList.innerHTML = '';
}



async function loadTodos()
{
    showLoading();
    const response =  await fetch(`${BASE_URL}/api/v1/todos`);
    // early return in case of error
    console.log(response)
    if(!response.ok)
    {
        hideLoading();
        alert("URL is not valid");
        // alert returns automatically
    }
    const data = await response.json();
    renderTodos(data.allTasks);

}

// sending a todo to be added in database through post request

todoForm.addEventListener("submit", async function(e){
    e.preventDefault();
    const taskValue = todoInput.value.trim();
    const taskDesc = todoDesc.value.trim();
    console.log(taskDesc)
    todoInput.value ='';
    todoDesc.value = '';
    if(!taskValue || typeof taskValue !== 'string' || !taskDesc || typeof taskDesc !== 'string')
    {
        alert("Task cannot be empty! It must be a string!");
    }
    const options = {
        method : "POST",
        headers : {
            "Content-type" : "application/json",
            "Charset" : "utf-8"
        },
        body: JSON.stringify({
            taskText : taskValue,
            taskDescription : taskDesc,
        })

    }
    
    const response = await fetch(`${BASE_URL}/api/v1/todos`, options);
    // if(!response.ok)
    // {
    //     alert("URL not valid");
    // }
    const data = await response.json();
    console.log(data);
    if(isListEmpty)
    {
        todoList.innerHTML = ''
        isListEmpty = false;
    }
    const newListItem = createNewListItem(data.newlyAddedTask)
    todoList.prepend(newListItem);
    // await loadTodos();
})

async function toggleTask(taskId){
        const options = {
            method : "PATCH",
            headers : {
                "Content-type" : "application/json"
            },
            body: JSON.stringify({
                taskId:taskId
            })
        }
        const response = await fetch(`${BASE_URL}/api/v1/todos/`, options);
        // const data = await response.json();
        // console.log(response);
        if(!response.ok)
        {
            alert("Invalid URL!");
        }
        const data = await response.json();
        console.log(data);
        // await loadTodos();
    }


async function deleteTask(taskId)
{
    const requestOptions = {
            method : "DELETE",
            headers : {
                "Content-type" : "application/json"
            },
            body: JSON.stringify({
                taskId:taskId
            })
        }
    const response = await fetch(`${BASE_URL}/api/v1/todos`, requestOptions)
    // console.log(response)
    if(!response.ok)
    {
        alert("Invalid URL!");
    }
    const data = await response.json();
    console.log(data);
    await loadTodos();
}

function createNewListItem(todo)
{
    const newListItem = document.createElement('li');

    const newcheckbox = document.createElement('input');
    newcheckbox.type = 'checkbox';
    newcheckbox.checked = todo.isTaskDone;
    // newContent.style.textDecoration = todo.isTaskDone ? 'linethrough' : 'none';

    const newContent = document.createElement('p');
    const taskTextSpan = document.createElement('span');
    taskTextSpan.textContent = todo.taskText;
    const timeStampSpan = document.createElement('small');
    timeStampSpan.textContent = todo.timestamp;
    newContent.appendChild(taskTextSpan);
    newContent.appendChild(timeStampSpan);
    const taskDesc = document.createElement('span')
    
    taskDesc.classList.add('desc');
    taskDesc.textContent = todo.taskDescription;
    newContent.appendChild(taskDesc)
    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'delete';
    deleteBtn.classList.add('del');
    
    const updateTaskTextBtn = document.createElement('button');
    updateTaskTextBtn.textContent = 'Edit Text';
    updateTaskTextBtn.classList.add('edit-text');

    const updateTaskDescriptionBtn = document.createElement('button');
    updateTaskDescriptionBtn.textContent = 'Edit Description';
    updateTaskDescriptionBtn.classList.add('edit-description');
    newContent.appendChild(taskDesc)
    newListItem.appendChild(newcheckbox);
    newListItem.appendChild(newContent);
    newListItem.appendChild(updateTaskTextBtn);
    newListItem.appendChild(updateTaskDescriptionBtn);
    newListItem.appendChild(deleteBtn);
    newcheckbox.addEventListener('change', () =>  toggleTask(todo.taskId));
    deleteBtn.addEventListener('click', () => deleteTask(todo.taskId));
    updateTaskTextBtn.addEventListener('click', () => {
        updateTaskTextBtn.remove();
        taskTextSpan.remove();
        const newformField = document.createElement('input');
        const newSubmitBtn = document.createElement('button');
        newSubmitBtn.textContent = 'save'
        newformField.defaultValue = todo.taskText;
        newContent.appendChild(newformField);
        newContent.appendChild(newSubmitBtn)
        newSubmitBtn.addEventListener('click', async  function(){
            if( typeof newformField.value.trim()  !== 'string' || !newformField.value.trim() )
            {
                alert("Task field cannot be empty")
            }
            const options = {
                method: "PATCH",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify({ taskText: newformField.value.trim() })
            }
            const response = await fetch(`${BASE_URL}/api/v1/todos/edit/taskText/${todo.taskId}`, options)
            if(!response.ok)
            {
                alert("Invalid url")
            }
            const data = await response.json();
            console.log(data);
            newformField.remove();
            newSubmitBtn.remove();
            // createNewListItem(data.updatedTask)
            // const taskTextSpan = document.createElement('span');
            // taskTextSpan.textContent = data.updatedTask.taskText;
            // newContent.prepend(taskTextSpan);
            await loadTodos()

        })


    });
    updateTaskDescriptionBtn.addEventListener('click', () => {
        updateTaskDescriptionBtn.remove();
        // console.log(tas)
        taskDesc.remove();
        const newformField = document.createElement('textarea');
        const newSubmitBtn = document.createElement('button');
        newSubmitBtn.textContent = 'save'
        newformField.defaultValue = todo.taskDescription;
        newContent.appendChild(newformField);
        newContent.appendChild(newSubmitBtn)
        newSubmitBtn.addEventListener('click', async  function(){
            if( typeof newformField.value.trim()  !== 'string' || !newformField.value.trim() )
            {
                alert("Task field cannot be empty")
            }
            const options = {
                method: "PATCH",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify({ taskDescription: newformField.value.trim() })
            }
            const response = await fetch(`${BASE_URL}/api/v1/todos/edit/taskDescription/${todo.taskId}`, options)
            if(!response.ok)
            {
                alert("Invalid url")
            }
            const data = await response.json();
            console.log(data);
            newformField.remove();
            newSubmitBtn.remove();
            // const taskDescSpan = document.createElement('span');
            // taskDescSpan.textContent = data.updatedTask.taskDescription;
            // newContent.append(taskDescSpan);
            // createNewListItem(data.updatedTask)
            await loadTodos()

        })


    } )
    return newListItem;
}



function renderTodos(todos)
{
    todoList.innerHTML = '';

    // handling empty state 

    if(todos.length == 0)
    {
        todoList.innerHTML = `<p>No tasks added yet. add your first task now !</p>`;
        isListEmpty = true;
        return;
    }

    isListEmpty = false;
    todos.map(todo => {
        const newListItem = createNewListItem(todo);
        todoList.prepend(newListItem);
    })
}