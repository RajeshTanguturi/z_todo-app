import { useEffect, useState } from "react";
import axios from "axios";
import TodoCard from "./components/TodoCard";
import "./App.css";

const API = "/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
    const res = await axios.get(API);
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;

    await axios.post(API, {
      title,
    });

    setTitle("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTodos();
  };

  const toggleTodo = async (id, completed) => {
    await axios.put(`${API}/${id}`, {
      completed,
    });

    fetchTodos();
  };

  return (
    <div className="container">

      <h1>Todo App</h1>

      <div className="input-section">
        <input
          value={title}
          placeholder="Enter a task..."
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <button onClick={addTodo}>
          Add
        </button>
      </div>

      <div className="todo-list">
        {todos.map((todo) => (
          <TodoCard
            key={todo._id}
            todo={todo}
            onDelete={deleteTodo}
            onToggle={toggleTodo}
          />
        ))}
      </div>

    </div>
  );
}

export default App;