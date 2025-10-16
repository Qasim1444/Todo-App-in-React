import React, { useState, useEffect } from "react";
import todoData from "../data/todos.json";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [isEditing, setIsEditing] = useState(null);
  const [editText, setEditText] = useState("");

  // Load todos from JSON file
  useEffect(() => {
    setTodos(todoData.todos || []);
  }, []);

  // Add new todo
  const addTodo = () => {
    if (!newTodo.trim()) return;
    const updatedTodos = [
      ...todos,
      { id: Date.now(), title: newTodo },
    ];
    setTodos(updatedTodos);
    setNewTodo("");
  };

  // Delete todo
  const deleteTodo = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };

  // Start editing
  const startEdit = (id, title) => {
    setIsEditing(id);
    setEditText(title);
  };

  // Save edited todo
  const saveEdit = (id) => {
    if (!editText.trim()) return;
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, title: editText } : todo
    );
    setTodos(updatedTodos);
    setIsEditing(null);
    setEditText("");
  };

  return (
    <div>
      <h2>To-Do List</h2>

      <input
        type="text"
        value={newTodo}
        placeholder="Add new task"
        onChange={(e) => setNewTodo(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {isEditing === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => saveEdit(todo.id)}>Save</button>
              </>
            ) : (
              <>
                <span>{todo.title}</span>
                <button onClick={() => startEdit(todo.id, todo.title)}>
                  Edit
                </button>
              </>
            )}
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
