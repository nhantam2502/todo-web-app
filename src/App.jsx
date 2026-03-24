import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [currentTab, setCurrentTab] = useState("all");
  const [inputValue, setInputValue] = useState("");

  // Thêm todo mới
  const handleAddTodo = () => {
    if (!inputValue.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      active: true,
    };
    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  // Tick/bỏ tick hoàn thành todo
  const handleToggleTodo = (todoId) => {
    setTodos(
      todos.map((todo) =>
        todo.id === todoId ? { ...todo, active: !todo.active } : todo,
      ),
    );
  };

  // Xóa tất cả todo đã hoàn thành
  const handleDeleteAllCompleted = () => {
    setTodos(todos.filter((todo) => todo.active));
  };

  // Lọc todo theo tab hiện tại
  const getFilteredTodos = () => {
    switch (currentTab) {
      case "active":
        // Tab Active chỉ hiển thị các task đang hoạt động (chưa làm xong)
        return todos.filter((todo) => todo.active);
      case "completed":
        // Tab Completed chỉ hiển thị các task đã làm xong (active = false)
        return todos.filter((todo) => !todo.active);
      default:
        return todos;
    }
  };

  const filteredTodos = getFilteredTodos();

  return (
    <div className="todo-app">
      <h1 className="app-title">#todo</h1>

      <div className="tabs">
        <button
          className={`tab ${currentTab === "all" ? "active" : ""}`}
          onClick={() => setCurrentTab("all")}
        >
          All
        </button>
        <button
          className={`tab ${currentTab === "active" ? "active" : ""}`}
          onClick={() => setCurrentTab("active")}
        >
          Active
        </button>
        <button
          className={`tab ${currentTab === "completed" ? "active" : ""}`}
          onClick={() => setCurrentTab("completed")}
        >
          Completed
        </button>
      </div>

      {/* CHỈ HIỂN THỊ khu vực thêm todo nếu KHÔNG ở tab Completed */}
      {currentTab !== "completed" && (
        <div className="add-todo-area">
          <input
            type="text"
            placeholder="add details"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="todo-input"
          />
          <button className="add-btn" onClick={handleAddTodo}>
            Add
          </button>
        </div>
      )}

      {/* Danh sách todo */}
      <div className="todo-list">
        {filteredTodos.map((todo) => (
          <div
            key={todo.id}
            className={`todo-item ${!todo.active ? "completed" : ""}`}
          >
            <label className="todo-content">
              <input
                type="checkbox"
                checked={!todo.active}
                onChange={() => handleToggleTodo(todo.id)}
                className="todo-checkbox"
              />
              {todo.text}
            </label>
          </div>
        ))}
      </div>

      {/* CHỈ HIỂN THỊ nút xóa hết khi ở tab Completed và có ít nhất 1 task hoàn thành */}
      {currentTab === "completed" && filteredTodos.length > 0 && (
        <button className="delete-all-btn" onClick={handleDeleteAllCompleted}>
          Delete all
        </button>
      )}
    </div>
  );
}

export default App;
