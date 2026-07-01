
import React, { useState, useEffect, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import * as taskApi from "./services/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [message, setMessage] = useState(null);

  const showMessage = useCallback((type, text) => {
    setMessage({ type, text });

    setTimeout(() => {
      setMessage(null);
    }, 3000);
  }, []);

  const loadTasks = useCallback(async () => {
    setLoading(true);

    try {
      const res = await taskApi.fetchTasks(filter);
      setTasks(res.data.data);
    } catch (err) {
      showMessage(
        "error",
        "Failed to load tasks. Is the backend server running?"
      );
    } finally {
      setLoading(false);
    }
  }, [filter, showMessage]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleFormSubmit = async (formData) => {
    try {
      if (editingTask) {
        await taskApi.updateTask(editingTask._id, formData);
        showMessage("success", "Task updated successfully");
        setEditingTask(null);
      } else {
        await taskApi.createTask(formData);
        showMessage("success", "Task added successfully");
      }

      loadTasks();
    } catch (err) {
      const errMsg = err.response?.data?.message || "Something went wrong";
      showMessage("error", errMsg);
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this task?");
    if (!ok) return;

    try {
      await taskApi.deleteTask(id);
      showMessage("success", "Task deleted");
      loadTasks();
    } catch (err) {
      showMessage("error", "Failed to delete task");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await taskApi.updateTask(id, { status: newStatus });
      loadTasks();
    } catch (err) {
      showMessage("error", "Failed to update status");
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="max-w-3xl mx-auto p-5">
      <header className="text-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">
          📋 Task Tracker
        </h1>
        <p className="text-gray-500 mt-1">
          Stay on top of your daily tasks
        </p>
      </header>

      {message && (
        <div
          className={
            "px-4 py-2 rounded-md mb-4 text-center font-medium " +
            (message.type === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800")
          }
        >
          {message.text}
        </div>
      )}

      <main>
        <TaskForm
          onSubmit={handleFormSubmit}
          editingTask={editingTask}
          onCancelEdit={handleCancelEdit}
        />

        <TaskList
          tasks={tasks}
          loading={loading}
          filter={filter}
          onFilterChange={setFilter}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      </main>

      <footer className="text-center mt-10 py-4 text-gray-400 text-sm">
        <p>Organise your tasks with ease</p>
      </footer>
    </div>
  );
}

export default App;
