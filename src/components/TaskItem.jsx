function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <span className={task.completed ? 'task-text completed' : 'task-text'}>
        {task.text}
      </span>
      <button onClick={() => onDelete(task.id)}>🗑</button>
    </div>
  )
}

export default TaskItem