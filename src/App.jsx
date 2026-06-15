import { useState } from 'react'
import Header from './components/Header'
import TaskItem from './components/TaskItem'
import TaskInfo from './components/TaskInfo'

function App() {
  const [tasks, setTasks] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState('all')

  function addTask() {
    if (inputValue.trim() === '') return
    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false
    }
    setTasks([...tasks, newTask])
    setInputValue('')
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <div>
      <Header
        inputValue={inputValue}
        setInputValue={setInputValue}
        addTask={addTask}
      />
      <div className="task-list">
        <TaskInfo
          tasks={tasks}
          filter={filter}
          setFilter={setFilter}
        />
        {filteredTasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </div>
  )
}

export default App