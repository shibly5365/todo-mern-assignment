import { useState, useEffect } from "react";
import api from "./api";
import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Pagination from "./components/Pagination";

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 5, pages: 1 });
  const [editingTodo, setEditingTodo] = useState(null);

  const fetchTodos = async (page = 1) => {
    setLoading(true);
    try {
      const response = await api.get(`/todos?page=${page}&limit=${pagination.limit}`);
      setTodos(response.data.data);
      setPagination(response.data.pagination);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (todoData) => {
    try {
      await api.post("/todos", todoData);
      fetchTodos(1);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add todo");
    }
  };

  const updateTodo = async (id, todoData) => {
    try {
      await api.put(`/todos/${id}`, todoData);
      fetchTodos(pagination.page);
      setEditingTodo(null);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update todo");
    }
  };

  const deleteTodo = async (id) => {
    if (!window.confirm("Are you sure you want to delete this todo?")) return;
    try {
      await api.delete(`/todos/${id}`);
      fetchTodos(pagination.page);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to delete todo");
    }
  };

  return (
    <div className="app-container">
      <div className="app-wrapper">
        <header className="app-header">
          <h1 className="app-title">
            Task Master
          </h1>
          <p className="app-subtitle">
            Manage your tasks efficiently and beautifully.
          </p>
        </header>

        {error && (
          <div className="alert-error" role="alert">
            <strong>Error: </strong> {error}
          </div>
        )}

        <TodoForm
          addTodo={addTodo}
          updateTodo={updateTodo}
          editingTodo={editingTodo}
          cancelEdit={() => setEditingTodo(null)}
        />

        <div className="todo-list-section">
          <TodoList
            todos={todos}
            deleteTodo={deleteTodo}
            setEditingTodo={setEditingTodo}
            loading={loading}
          />

          <Pagination
            pagination={pagination}
            onPageChange={fetchTodos}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
