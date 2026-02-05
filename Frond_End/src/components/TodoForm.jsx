import React, { useState, useEffect } from "react";
import { FaPlus, FaSave, FaTimes } from "react-icons/fa";
import "./TodoForm.css";

const TodoForm = ({ addTodo, updateTodo, editingTodo, cancelEdit }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");

    useEffect(() => {
        if (editingTodo) {
            setTitle(editingTodo.title);
            setDescription(editingTodo.description || "");
            setStatus(editingTodo.status);
        } else {
            setTitle("");
            setDescription("");
            setStatus("Pending");
        }
    }, [editingTodo]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        if (editingTodo) {
            updateTodo(editingTodo._id, { title, description, status });
        } else {
            addTodo({ title, description });
            setTitle("");
            setDescription("");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="glass-panel todo-form">
            <h2>
                {editingTodo ? "Edit Task" : "Add New Task"}
            </h2>
            <div className="form-group">
                <input
                    type="text"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="input-field"
                    required
                />
                <textarea
                    placeholder="Description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="input-field"
                />
                {editingTodo && (
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="input-field"
                        style={{ cursor: 'pointer' }}
                    >
                        <option value="Pending">Pending</option>
                        <option value="In-Progress">In-Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                )}
                <div className="form-actions">
                    {editingTodo && (
                        <button
                            type="button"
                            onClick={cancelEdit}
                            className="btn btn-secondary"
                        >
                            <FaTimes /> Cancel
                        </button>
                    )}
                    <button type="submit" className="btn btn-primary">
                        {editingTodo ? <FaSave /> : <FaPlus />}
                        {editingTodo ? "Update Task" : "Add Task"}
                    </button>
                </div>
            </div>
        </form>
    );
};

export default TodoForm;
