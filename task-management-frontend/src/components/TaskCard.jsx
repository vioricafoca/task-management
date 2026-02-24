import React from "react";

function TaskCard({ task, onStatusChange, onDelete }) {
    return (
        <div className={`task-card ${task.status}`}>
            <div className="task-info">
                <h3>{task.title}</h3>
                <p>Status: {task.status}</p>
            </div>

            <div className="task-actions">
                <button onClick={() => onStatusChange(task.id)}>
                    Change Status
                </button>
                <button className="delete-btn" onClick={() => onDelete(task.id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TaskCard;