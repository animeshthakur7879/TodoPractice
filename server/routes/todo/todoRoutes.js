const express = require("express")
const { getAllTodos, createTodo, removeTodo, updateTodo } = require("../../controllers/todo/todoControllers")
const protect = require("../../middlewares/authMiddleware")

const router = express.Router()

router.get("/" , protect ,  getAllTodos)
router.post("/" , protect ,  createTodo)
router.delete("/:tid" , protect ,  removeTodo)
router.put("/:tid" , protect ,  updateTodo)

module.exports = router