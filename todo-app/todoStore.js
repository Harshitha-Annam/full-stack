let nextId = 1;

function TodoStore(){
    this.todoStore = [];
}



function Task(taskText, taskDescription, isTaskDone = false)
{
    this.taskId = nextId++;
    this.taskText = taskText;
    this.taskDescription = taskDescription
    this.isTaskDone = isTaskDone;
    this.timestamp = new Date();

}

TodoStore.prototype.getAllTodos = function (){
    return this.todoStore;
}

TodoStore.prototype.saveTodo = function (taskText, taskDescription)
{
    const newtask = new Task(taskText, taskDescription);
    this.todoStore.push(newtask);
    return newtask;
}


TodoStore.prototype.toggleTodo = function (taskIdTobeToggled)
{
    const taskToToggle = this.todoStore.find((task) => task.taskId === taskIdTobeToggled);
    if(!taskToToggle)
    {
        return null;
    }
    taskToToggle.isTaskDone = !taskToToggle.isTaskDone;
    return taskToToggle;
}

TodoStore.prototype.deleteTask = function (taskIdTobeDeleted)
{
    // const updatedTodoStore = this.todoStore.filter(todo => todo.taskId !== taskIdTobeDeleted);
    const taskTobeDeleted = this.todoStore.find((task) => task.taskId === taskIdTobeDeleted);
    
    // this.todoStore = [...updatedTodoStore];
    if(!taskTobeDeleted)
    {
        return null;
    }
    this.todoStore.splice(this.todoStore.indexOf(taskTobeDeleted), 1);
    return taskTobeDeleted;
}

TodoStore.prototype.updateTaskText = function (taskId, taskText)
{
    console.log(taskId, taskText)
    const taskToUpdate = this.todoStore.find(el => el.taskId === taskId);
    if(!taskToUpdate)
    {
        return null;
    }
    taskToUpdate.taskText = taskText;
    return taskToUpdate;
}

TodoStore.prototype.updateTaskDescription = function (taskId, taskDescription)
{
    const taskToUpdate = this.todoStore.find(el => el.taskId === taskId);
    if(!taskToUpdate)
    {
        return null;
    }
    taskToUpdate.taskDescription = taskDescription;
    return taskToUpdate;
}


module.exports={
    Task, TodoStore
}