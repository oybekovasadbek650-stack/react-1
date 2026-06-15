function Header({ inputValue, setInputValue, addTask }) {
  return (
    <header className="header">
      <h1 className="logo">
        <span className="logo-blue">to</span>
        <span className="logo-purple">do</span>
      </h1>

      <div className="input-wrapper">
        <input
          type="text"
          placeholder="Add a new task..."
          className="task-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
        />
        <button className="add-btn" onClick={addTask}>Create +</button>
      </div>
    </header>
  )
}

export default Header