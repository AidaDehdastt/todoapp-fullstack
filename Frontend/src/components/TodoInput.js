import { useState } from "react";

function TodoInput({ onAdd }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = (e) => {
  e.preventDefault();

  if (title.trim() === "") return;

  onAdd({
    title,
    category,
    priority,
    isCompleted: false
  });

  setTitle("");
  setCategory("");
};

  return (
    <form onSubmit={handleSubmit} className="input-box">
      <input
        placeholder="Todo title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button>Add</button>
    </form>
  );
}

export default TodoInput;