const express = require("express")
const app = express() 
require("dotenv").config()
const color =require("colors")
const connectDB = require("./config/db_config")
const errorHandler = require("./middlewares/errorHandler")
const cors = require("cors")


const PORT = process.env.PORT
app.use(cors())


connectDB()

//BODY PARSER 
app.use(express.json())
app.use(express.urlencoded({extended : true }))

app.get("/" , (req , res) => {
    res.send("Crud API is live")
})

//AUTH ROUTES
app.use("/api/auth" , require("./routes/auth/authRoutes"))

//Todo Routes 
app.use("/api/todo" , require("./routes/todo/todoRoutes"))


app.use(errorHandler)

app.listen(PORT , () => {
    console.log(`Server is running at port : ${PORT}`.bgBlue)
})