import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./Dashboard.css";

export const Dashboard = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!task.trim()) return;
    await API.post("/tasks", { title: task });
    setTask("");
    loadTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    loadTasks();
  };

  return (
    <div className="dashboard-container">

      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome! You are successfully logged in.</p>
      </header>

      
      <div className="task-section">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>

        <ul className="task-list">
          {tasks.map((t) => (
            <li key={t.id}>
              {t.title}
              <button onClick={() => deleteTask(t.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>

      
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Users</h3>
          <p>Manage all users</p>
        </div>
        <div className="dashboard-card">
          <h3>Reports</h3>
          <p>View analytics</p>
        </div>
        <div className="dashboard-card">
          <h3>Settings</h3>
          <p>Update preferences</p>
        </div>
      </div>
    </div>
  );
};
