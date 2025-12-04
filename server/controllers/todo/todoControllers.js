const expressAsyncHandler = require("express-async-handler")
const Todo = require("../../models/todoModel")

const getAllTodos = expressAsyncHandler(async (req , res) => {
    const todos = await Todo.find({user : req.user._id})
    if(!todos){
        res.status(400)
        throw new Error("No Todos found")
    }

    res.status(200).json(todos)
})

const createTodo = expressAsyncHandler(async (req , res) => {
    
    const {title , description} = req.body
    if(!title) {
        res.status(400)
        throw new Error("Enter title")
    }

    const todo = await Todo.create({
        user : req.user._id ,
        title : title , 
        description : description
    })

    if(!todo) {
        res.status(400)
        throw new Error("Todo not created")
    }

    res.status(201).json(todo)


})

const removeTodo = expressAsyncHandler(async(req , res) => {
    const todo = await Todo.findByIdAndDelete(req.params.tid)

    if(!todo){
        res.status(400)
        throw new Error("Error in deleting todo")
    }

    res.status(200).json({
        msg : "Todo Deleted" ,
        id : req.params.tid
    })
}
)

const updateTodo = expressAsyncHandler(async(req , res) => {
    const todo = await Todo.findByIdAndUpdate(req.params.tid , req.body)
    if(!todo){
        res.status(400)
        throw new Error("Error in updating todo")
    }

    res.status(200).json(todo)
})

module.exports = {getAllTodos , createTodo , removeTodo , updateTodo}