const express = require("express");
const app = express();
const taskRoutes = require("./routes/routes")

app.use(express.json());
app.use("/tasks",taskRoutes)


app.listen(8080,()=>{
    console.log("Server is listening to 8080")
})