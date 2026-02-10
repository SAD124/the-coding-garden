import React, { useState, useEffect } from 'react'

const ToDoList = () => {
  const [todolist, setTodolist] = useState([])

  // ✅ Load saved tasks on mount
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem('todolist'))
    if (savedTasks) setTodolist(savedTasks)
  }, [])

  // ✅ Save to localStorage whenever list updates
  useEffect(() => {
    localStorage.setItem('todolist', JSON.stringify(todolist))
  }, [todolist])

  // ✅ Add new task
  const saveToDoList = (e) => {
    e.preventDefault();
    let todoname = e.target.todoname.value.trim()

    if (todoname === "") {
      alert('Please enter a task name')
      return
    }

    if (!todolist.some(item => item.text === todoname)) {
      setTodolist([...todolist, { text: todoname, completed: false }])
      e.target.reset()
    } else {
      alert("ToDo name already exists")
    }
  }

  // ✅ Delete a specific task
  const deleteTask = (index) => {
    const updated = todolist.filter((_, i) => i !== index)
    setTodolist(updated)
  }

  // ✅ Toggle complete status
  const toggleComplete = (index) => {
    const updated = todolist.map((item, i) =>
      i === index ? { ...item, completed: !item.completed } : item
    )
    setTodolist(updated)
  }

  // ✅ Clear all tasks
  const clearAll = () => {
    if (window.confirm("Are you sure you want to delete all tasks?")) {
      setTodolist([])
      localStorage.removeItem('todolist')
    }
  }

  // ✅ Count remaining (incomplete) tasks
  const remainingTasks = todolist.filter(task => !task.completed).length

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200 p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 tracking-wide">ToDo List</h1>

      {/* Input form */}
      <form
        onSubmit={saveToDoList}
        className="w-full max-w-[600px] flex gap-4 bg-white p-5 rounded-xl shadow-lg"
      >
        <input
          name="todoname"
          type="text"
          placeholder="Enter task name..."
          className="basis-[75%] h-[45px] border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          className="basis-[25%] bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:scale-105 transition-transform duration-300"
        >
          Save
        </button>
      </form>

      {/* Task List */}
      <div className="bg-white w-[400px] mx-auto mt-10 rounded-xl shadow-lg p-5">
        {todolist.length === 0 ? (
          <p className="text-center text-gray-500">No tasks yet. Add one above!</p>
        ) : (
          <>
            <ul className="space-y-3 mb-5">
              {todolist.map((item, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center bg-gray-100 px-4 py-3 rounded-lg text-gray-800 font-medium hover:bg-gray-200 transition-all duration-300"
                >
                  <span
                    onClick={() => toggleComplete(index)}
                    className={`cursor-pointer select-none ${
                      item.completed ? 'line-through text-gray-500' : ''
                    }`}
                  >
                    {item.text}
                  </span>
                  <span
                    onClick={() => deleteTask(index)}
                    className="text-red-500 text-xl font-bold cursor-pointer hover:scale-110 transition-transform duration-200"
                  >
                    &times;
                  </span>
                </li>
              ))}
            </ul>

            {/* Task Counter */}
            <p className="text-gray-600 text-sm text-center mb-3">
              ✅ {remainingTasks} task{remainingTasks !== 1 ? 's' : ''} remaining
            </p>

            {/* Clear All Button */}
            <button
              onClick={clearAll}
              className="w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition-all duration-300"
            >
              Clear All
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default ToDoList