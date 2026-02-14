import { useState, useEffect } from "react";
import type { Task } from "./types/Task";
import AddTaskForm from "./components/AddTaskForm";
import FilterButtons from "./components/FilterButtons";
import TaskList from "./components/TaskList";
import "./App.css";

type Filter = "all" | "active" | "completed";

function App() {
  // Load tasks from localStorage on first render, or start with []
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState<Filter>("all");

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const editTask = (id: number, newTitle: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  // Derived state — filter tasks based on current filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; // "all"
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="app">
      <h1>Task Tracker</h1>
      <AddTaskForm onAdd={addTask} />
      {tasks.length > 0 && (
        <p className="task-stats">
          {completedCount} of {tasks.length} completed
        </p>
      )}
      <div className="toolbar">
        <FilterButtons current={filter} onChange={setFilter} />
        {completedCount > 0 && (
          <button className="clear-btn" onClick={clearCompleted}>
            Clear Completed
          </button>
        )}
      </div>
      <TaskList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />
    </div>
  );
}

export default App;
