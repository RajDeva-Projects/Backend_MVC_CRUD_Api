const express = require("express")
const router = express.Router();
const {getAllTasks,createTasks,updateTask,deleteTask} = require("../Controller/task.controller")

router.get("/",getAllTasks);
router.post("/create-task",createTasks);
router.put("/:id",updateTask);
router.delete("/:id",deleteTask)
module.exports = router;