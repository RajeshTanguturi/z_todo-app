function TodoCard({ todo, onDelete, onToggle }) {
  return (
    <div className={`todo-card ${todo.completed ? "completed" : ""}`}>
      <div className="todo-content">
        <h3>{todo.title}</h3>

        <p>
          {new Date(todo.createdAt).toLocaleString()}
        </p>
      </div>

      <div className="actions">
        <button
          className="complete-btn"
          onClick={() =>
            onToggle(todo._id, !todo.completed)
          }
        >
          {todo.completed ? "Undo" : "Done"}
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(todo._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoCard;