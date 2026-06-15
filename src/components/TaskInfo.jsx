function TaskInfo({ tasks, filter, setFilter }) {
  const completedCount = tasks.filter(t => t.completed).length

  return (
    <div className="task-info">
      <div className="counter">
        <span>Jami: <strong>{tasks.length}</strong></span>
        <span>Bajarildi: <strong>{completedCount}</strong></span>
      </div>
      <div className="filters">
        <button
          className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('all')}
        >Hammasi</button>
        <button
          className={filter === 'active' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('active')}
        >Aktiv</button>
        <button
          className={filter === 'completed' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('completed')}
        >Bajarilgan</button>
      </div>
    </div>
  )
}

export default TaskInfo