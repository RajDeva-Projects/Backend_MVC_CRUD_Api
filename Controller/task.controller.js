const taskModal = require("../Model/TaskModel");

//GET
const getAllTasks = (req, res) => {
    return res.status(200).json(taskModal);
}

//POST
const createTasks = (req, res) => {
    const { title, status } = req.body;

    if (!title || !status) {
        return res.status(400).json({ message: "Both fields are required" });
    }
    
    const newTask = {
        id: taskModal.length ? taskModal[taskModal.length - 1].id + 1 : 1,
        title,
        status
    };
    // console.log(newTask);
    // console.log(taskModal.length)
    taskModal.push(newTask);
    return res.status(201).json({ message: "Task is created" });
}

//PUT
const updateTask = (req, res) => {
    const id = parseInt(req.params.id);
    const { title, status } = req.body;
    const task = taskModal.find(task => task.id === id);
    if (task) {
        task.title = title ?? task.title;
        task.status = status ?? task.status;
        return res.status(200).json({ message: "Task is updated" });
    } else {
        return res.status(404).json({ message: "Task not found" });
    }
}

//DELETE

const deleteTask = (req,res) => {
    const id  = parseInt(req.params.id);
    const taskIndex = taskModal.findIndex(task => task.id === id);
    if(taskIndex !== -1){
        taskModal.splice(taskIndex,1)
        res.status(200).json({message:"Task is deleted"})
    } else {
        res.status(404).json({message:"Task not found"})
    }

}

module.exports ={getAllTasks,createTasks,updateTask,deleteTask}