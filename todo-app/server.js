const express = require("express");

const app = express();

const PORT = 3000;
const { TodoStore } = require("./todoStore.js");
const todoStoreInstance = new TodoStore();
// middlewares 
app.use(express.static("public"));
app.use(express.json());

// endpoints and crud ops

app.get('/api/v1/todos', (request, response) => {
    const allTasks = todoStoreInstance.getAllTodos();
    response.json({
        success: true,
        allTasks : allTasks
    })
    return;
})


// post request to add a task

app.post("/api/v1/todos", (request, response) => {
    const { taskText, taskDescription } = request.body;
    if(!taskText.trim() || typeof taskText !== 'string' || !taskDescription.trim() || typeof taskDescription !== 'string')
    {
        response.status(400).json({
            error:true,
            message: "task cannot be empty! It must be a string!"
        });
        return;
    }
    const newAddedTask = todoStoreInstance.saveTodo(taskText, taskDescription);
    console.log(newAddedTask);
    response.status(200).json({
        success: true,
        message: "Task Added successfully",
        newlyAddedTask: newAddedTask
    });
    return;
})


app.patch('/api/v1/todos', (request, response) => {
    const { taskId } = request.body;
    if(!taskId)
    {
        response.status(400).json(
            {
                error: true,
                message: " 400 - invalid parameters"
            }
        );
        return;
    }
    const updatedTodo = todoStoreInstance.toggleTodo(taskId);
    if(!updatedTodo)
    {
        response.status(400).json({
            error:true,
            message: "Invalid Parameters"
        });
        return;
    }
    console.log( typeof response.status(200).json({
        success : true,
        updatedTask : updatedTodo
    }));
    return;
})


app.patch('/api/v1/todos/edit/taskText/:taskId', (request, response) => {
    const { taskId } = request.params;
    const { taskText } = request.body;
    if(!taskId)
    {
        response.status(400).json({
            error : true,
            message: "Could not find task to update!"
        })
        return;
    }
    const updatedTask = todoStoreInstance.updateTaskText(Number(taskId), taskText);
    console.log(updatedTask)

    if(!updatedTask)
    {
        response.status(400).json({
            error:true,
            message : "Task Text could not be updated!"
        })
        return;
    }
    response.status(200).json({
        success: true,
        message : "Task Text has been updated Successfully!",
        updatedTask : updatedTask
    });
    return;
})


app.patch('/api/v1/todos/edit/taskDescription/:taskId', (request, response) => {
    const { taskId } = request.params;
    const { taskDescription } = request.body;
    if(!taskId)
    {
        response.status(400).json({
            error : true,
            message: "Could not find task to update!"
        });
        return;
    }
    const updatedTask = todoStoreInstance.updateTaskDescription(Number(taskId), taskDescription);
    console.log(updatedTask)
    if(!updatedTask)
    {
        response.status(400).json({
            error:true,
            message : "Task Description could not be updated!"
        });
        return;
    }
    response.status(200).json({
        success: true,
        message : "Task Description has been updated Successfully!",
        updatedTask : updatedTask
    });
    return;
})

app.delete('/api/v1/todos', (request, response) => {
    const { taskId } = request.body;
    if(!taskId)
    {
        response.status(400).json(
            {
                error: true,
                message: " 400 - invalid parameters"
            }
        );
        return;
    }
    const deletedTask = todoStoreInstance.deleteTask(taskId);
    if(!deletedTask)
    {
        response.status(400).json({
            error:true,
            message: "Could not find the task to delete!"
        });
        return;
    }
    response.status(200).json({
        success: true,
        deletedTask : deletedTask
    });
    return;
    
})
app.listen(PORT, () => {
    console.log("server started at port", PORT);
    console.log(`http://localhost:${PORT}`)
})