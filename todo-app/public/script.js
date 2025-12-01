const inputEl = document.getElementById('task');
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById('todo-list');
const todoForm = document.querySelector('form');
const clearBtn = document.getElementById('clear');
clearBtn.style.display = 'none';
inputEl.focus();
// console.log(inputEl, addBtn, todoList);

// local storage structure

// const todos = [];

let todos = JSON.parse(localStorage.getItem('todos')) || [];

// console.log(savedTodos, typeof savedTodos);

let FILTER = 'all';

function renderTodos(todos, filter = 'all')
{
    FILTER = filter;
    if(todos.length == 0)
    {
        todoList.innerHTML = '<p>No Tasks Yet</p>';
    }
    todoList.innerHTML = '';
    if(todos.length > 0)
{
    todos.forEach((todo, index) => {
        const todoEl = document.createElement('li');
        todoEl.textContent = todo.task;
        todoEl.id = todo.id;
        const iscomplete = document.createElement('input');
        iscomplete.type = 'checkbox';
        iscomplete.checked = (todo.completed);
        const delBtn = document.createElement('button');
        delBtn.textContent = 'delete';
        delBtn.addEventListener('click', function(event){
            // console.log(event.target);
            // console.log(todo)
            todos = todos.filter(el => el.id !== todo.id);
            
            if(todos.length == 0)
            {
                todoList.innerHTML = '<p>No Tasks Yet</p>';
            }
            localStorage.setItem("todos", JSON.stringify(todos))
            todos = JSON.parse(localStorage.getItem('todos')) || [];
            renderTodos(todos, filter);
        })
        iscomplete.addEventListener('change', function(event)
    {
        todos.forEach(el => {
            if(todo.id === el.id)
            {
                el.completed = !el.completed;
            }
            });
        localStorage.setItem("todos", JSON.stringify(todos))
        todos = JSON.parse(localStorage.getItem('todos')) || [];
        renderTodos(todos, filter);
        

    })
        todoList.appendChild(todoEl);
        if(filter === 'all')
        {
            
            todoEl.style.display='block';
        }
        else if(filter === 'done')
        {
            todoEl.style.display = (todo.completed ? 'block' : 'none');
        }
        else
        {
            todoEl.style.display = (todo.completed? 'none':'block');
        }
        todoEl.appendChild(iscomplete)
        todoEl.appendChild(delBtn);
    })
    clearBtn.style.display= 'block';
}
}

renderTodos(todos, 'all')


todoForm.addEventListener('submit', function(event){
    event.preventDefault();
    const newTask = inputEl.value.trim();
    if(!newTask)
    {
        alert("Please Enter a valid task.");
        inputEl.value = "";
        inputEl.focus();
    }
    else{
        // const newListEl = document.createElement('li');
        // newListEl.textContent = newTask;
        // todoList.appendChild(newListEl);
        // const iscomplete = document.createElement('input');
        // iscomplete.type = 'checkbox';
        // newListEl.appendChild(iscomplete)
        todos.unshift({id : crypto.randomUUID(),task:inputEl.value, completed:false});
        localStorage.setItem("todos", JSON.stringify(todos))
        inputEl.value= "";
        todos = JSON.parse(localStorage.getItem('todos')) || [];
        renderTodos(todos, FILTER);
        if(clearBtn.style.display === 'none')
        {
            clearBtn.style.display = 'block';
        }
        inputEl.focus();
    }
})

clearBtn.addEventListener('click', function(){
    todoList.innerHTML = "";
    clearBtn.style.display='none';
    inputEl.focus();
    localStorage.setItem("todos", JSON.stringify([]));
    todos = [];
    todoList.innerHTML = "<p>No tasks yet</p>"

})


const filters = document.querySelectorAll('.filter');
filters.forEach(filterRadio => {
    filterRadio.addEventListener('change', function() {
        if(filterRadio.value === 'all')
        {
            renderTodos(todos, 'all');
        }
        else if(filterRadio.value === 'done')
        {
            renderTodos(todos, 'done');

        }
        else{
            renderTodos(todos, 'pending');
        }
    })
})