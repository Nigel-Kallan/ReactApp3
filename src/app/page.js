"use client";

import { useEffect, useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";

import {
  getTasks,
  addTask,
  toggleTask,
  deleteTask,
} from "./services/taskService";

export default function Home() {
  const [tasks, setTasks] = useState([]);

  // LOAD TASKS
  useEffect(() => {
    setTasks(getTasks());
  }, []);

  // ADD TASK
  const handleAddTask = (title) => {
    addTask(title);
    setTasks([...getTasks()]);
  };

  // TOGGLE TASK
  const handleToggleTask = (id) => {
    toggleTask(id);
    setTasks([...getTasks()]);
  };

  // DELETE TASK
  const handleDeleteTask = (id) => {
    deleteTask(id);
    setTasks([...getTasks()]);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-6">
        Task Management App
      </h1>

      <TaskForm onAddTask={handleAddTask} />

      <div>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
          />
        ))}
      </div>
    </main>
  );
}