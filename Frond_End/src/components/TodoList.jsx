import React from "react";
import { FaEdit, FaTrash, FaClock, FaSpinner, FaCalendarAlt } from "react-icons/fa";
import "./TodoList.css";

const TodoList = ({ todos, deleteTodo, setEditingTodo, loading }) => {
    if (loading) {
        return (
            <div className="loading-container">
                <FaSpinner className="spinner" />
            </div>
        );
    }

    if (todos.length === 0) {
        return (
            <div className="glass-panel empty-state">
                <p>No tasks found. Add one to get started!</p>
            </div>
        );
    }

    const getStatusClass = (status) => {
        switch (status) {
            case "Completed": return "status-completed";
            case "In-Progress": return "status-in-progress";
            default: return "status-pending";
        }
    };

    return (
        <div className="todo-list-section">
            <div className="todo-list-container">
                {todos.map((todo) => (
                    <div key={todo._id} className="glass-panel todo-item">
                        <div className="todo-content">
                            <div className="todo-header">
                                <h3 className={`todo-title ${todo.status === 'Completed' ? 'todo-completed' : ''}`}>
                                    {todo.title}
                                </h3>
                                <span className={`status-badge visible-sm ${getStatusClass(todo.status)}`}>
                                    {todo.status}
                                </span>
                            </div>

                            {todo.description && (
                                <p className="todo-desc">
                                    {todo.description}
                                </p>
                            )}

                            <div className="todo-meta">
                                <div className="date-badge">
                                    <FaCalendarAlt />
                                    {new Date(todo.createdAt).toLocaleDateString()}
                                </div>
                                <span className={`status-badge hidden-sm ${getStatusClass(todo.status)}`}>
                                    {todo.status}
                                </span>
                            </div>
                        </div>

                        <div className="todo-actions">
                            <button
                                onClick={() => setEditingTodo(todo)}
                                className="btn-icon edit"
                                title="Edit"
                            >
                                <FaEdit size={18} />
                            </button>
                            <button
                                onClick={() => deleteTodo(todo._id)}
                                className="btn-icon delete"
                                title="Delete"
                            >
                                <FaTrash size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TodoList;
