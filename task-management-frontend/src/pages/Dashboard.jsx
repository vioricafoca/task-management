import React, { useState } from "react";
import TaskCard from "../components/TaskCard";
import "../styles/dashboard.css";

function Dashboard() {
    const [tasks, setTasks] = useState([
        { id: 1, title: "Build UI", status: "todo" },
        { id: 2, title: "Connect API", status: "in_progress" },
    ]);

    const [newTaskTitle, setNewTaskTitle] = useState("");

    const addTask = () => {
        if (!newTaskTitle.trim()) return;

        const newTask = {
            id: Date.now(),
            title: newTaskTitle,
            status: "todo",
        };

        setTasks([...tasks, newTask]);
        setNewTaskTitle("");
    };

    const changeStatus = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id
                    ? {
                        ...task,
                        status:
                            task.status === "todo"
                                ? "in_progress"
                                : task.status === "in_progress"
                                    ? "done"
                                    : "todo",
                    }
                    : task
            )
        );
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    return (
        <div className="dashboard">
            <h1>TaskFlow Dashboard</h1>

            <div className="task-form">
                <input
                    type="text"
                    placeholder="Enter task title..."
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                />
                <button onClick={addTask}>Add Task</button>
            </div>

            <div className="task-list">
                {tasks.length === 0 ? (
                    <p>No tasks yet.</p>
                ) : (
                    tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onStatusChange={changeStatus}
                            onDelete={deleteTask}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default Dashboard;