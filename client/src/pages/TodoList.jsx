import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { createTodo, getTodo, removeTodo, updateTodo } from '../features/todo/todoSlice';
import { useEffect } from 'react';
import { toast } from 'react-toastify';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [showForm, setShowForm] = useState(false);

  const dispatch = useDispatch()

  const ntodos = useSelector(state => state.todo)

  useEffect(() => {
    dispatch(getTodo())
  } , [])

  // console.log(ntodos.ntodos)

  const handleAddTodo = async(e) => {
    e.preventDefault();
    if (title.trim() && description.trim()) {
      const newTodo = {
        id: Date.now(),
        title,
        description,
        completed: false,
        createdAt: new Date().toLocaleDateString(),
      };
      const formData = {
        title : title ,
        description : description
      }
      await dispatch(createTodo(formData))
      toast.success("Task added")
      // console.log(formData)
      setTodos([newTodo, ...todos]);
      setTitle('');
      setDescription('');
      setShowForm(false);
    }
  };

  const handleDeleteTodo = async(id) => {
    // console.log(id)
    await dispatch(removeTodo(id))
    await dispatch(getTodo())
    toast.success("Task removed")
    // setTodos(ntodos?.ntodos.filter((todo) => todo._id !== id));
  };

  const handleEditTodo = (todo) => {
    setEditingId(todo._id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
  };

  const handleSaveEdit = async(id) => {
    const formData = {
      title : editTitle , 
      description : editDescription
    }
    // console.log(formData)
    // console.log(id)
    await dispatch(updateTodo({formData , id}))
    await dispatch(getTodo())
    toast.success("Task Updated")
    
    // setTodos(
    //   todos.map((todo) =>
    //     todo.id === id
    //       ? { ...todo, title: editTitle, description: editDescription }
    //       : todo
    //   )
    // );
    // console.log(todo)
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo._id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Navbar />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4">
            My Todos
          </h2>
          <p className="text-gray-400 text-lg">Stay organized and productive</p>
        </div>

        <div className="mb-8">
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="w-full py-4 px-6 glass-effect rounded-2xl border-2 border-dashed border-blue-500/30 hover:border-blue-500/50 text-blue-400 font-semibold transition-all duration-300 hover:scale-[1.02] flex items-center justify-center space-x-3 group"
            >
              <svg
                className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>Add New Todo</span>
            </button>
          ) : (
            <div className="glass-effect rounded-2xl p-6 shadow-2xl border border-blue-500/20">
              <form onSubmit={handleAddTodo} className="space-y-5">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-100 placeholder-gray-500"
                    placeholder="Enter todo title..."
                    required
                  />
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="3"
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-100 placeholder-gray-500 resize-none"
                    placeholder="Enter todo description..."
                    required
                  ></textarea>
                </div>

                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
                  >
                    Add Todo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setTitle('');
                      setDescription('');
                    }}
                    className="px-6 py-3 bg-gray-800/50 hover:bg-gray-800 text-gray-300 font-semibold rounded-xl border border-gray-700 transition-all duration-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {ntodos?.ntodos.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-300 mb-2">No todos yet</h3>
            <p className="text-gray-500">Click the button above to create your first todo</p>
          </div>
        ) : (
          <div className="space-y-4">
            {ntodos?.ntodos.map((todo) => (
              <div
                key={todo._id}
                className={`glass-effect rounded-2xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl border ${
                  todo.completed ? 'border-green-500/30' : 'border-white/10'
                }`}
              >
                {editingId === todo._id ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-100"
                      placeholder="Edit title..."
                    />
                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      rows="3"
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-100 resize-none"
                      placeholder="Edit description..."
                    ></textarea>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleSaveEdit(todo._id)}
                        className="flex-1 py-2.5 px-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-xl transition-all duration-300"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="flex-1 py-2.5 px-4 bg-gray-800/50 hover:bg-gray-800 text-gray-300 font-semibold rounded-xl border border-gray-700 transition-all duration-300"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start space-x-3 flex-1">
                        <button
                          onClick={() => toggleComplete(todo._id)}
                          className={`mt-1 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                            todo.isCompleted
                              ? 'bg-green-500 border-green-500'
                              : 'border-gray-600 hover:border-blue-500'
                          }`}
                        >
                          {todo.isCompleted && (
                            <svg
                              className="w-4 h-4 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </button>
                        <div className="flex-1">
                          <h3
                            className={`text-xl font-semibold mb-2 transition-all ${
                              todo.isCompleted
                                ? 'text-gray-500 line-through'
                                : 'text-gray-100'
                            }`}
                          >
                            {todo.title}
                          </h3>
                          <p
                            className={`text-gray-400 leading-relaxed ${
                              todo.isCompleted ? 'line-through' : ''
                            }`}
                          >
                            {todo.description}
                          </p>
                          <p className="text-xs text-gray-600 mt-3">{todo.createdAt}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <button
                          onClick={() => handleEditTodo(todo)}
                          className="p-2.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-xl border border-blue-500/30 transition-all duration-300 hover:scale-110"
                          title="Edit"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDeleteTodo(todo._id)}
                          className="p-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl border border-red-500/30 transition-all duration-300 hover:scale-110"
                          title="Delete"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoList;
