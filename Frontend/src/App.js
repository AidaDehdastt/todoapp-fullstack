import { useEffect, useState } from "react";
import { getTodos, createTodo, updateTodo, deleteTodo } from "./api";
import TodoList from "./components/TodoList";
import TodoInput from "./components/TodoInput";
import "./index.css";

function App() {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    const res = await getTodos();
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (todo) => {
    await createTodo(todo);
    fetchTodos();
  };

  const toggleTodo = async (todo) => {
    await updateTodo(todo.id, {
      ...todo,
      isCompleted: !todo.isCompleted,
    });
    fetchTodos();
  };

  const removeTodo = async (id) => {
    await deleteTodo(id);
    fetchTodos();
  };

  return (
    <div className="container">
      <h1>Todo App</h1>

      <TodoInput onAdd={addTodo} />

      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={removeTodo}
      />
    </div>
  );
}

export default App;