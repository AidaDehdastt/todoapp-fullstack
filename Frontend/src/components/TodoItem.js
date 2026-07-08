function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      
      <div
        onClick={() => onToggle(todo)}
        className={todo.isCompleted ? "done" : ""}
      >
        <h3>{todo.title}</h3>

        <p>
          {todo.category} | {todo.priority}
        </p>

        <small>
          Skapad: {new Date(todo.createdAt).toLocaleString()}
        </small>
      </div>

      <div className="buttons">
        <button onClick={() => onToggle(todo)}>
          {todo.isCompleted ? "Ångra" : "Klar"}
        </button>

        <button onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;