import React, { useState, useEffect } from "react";

const TaskForm = ({ onSubmit, editingTask, onCancelEdit }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
    dueDate: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || "",
        description: editingTask.description || "",
        status: editingTask.status || "pending",
        priority: editingTask.priority || "medium",
        dueDate: editingTask.dueDate ? editingTask.dueDate.substring(0, 10) : "",
      });
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (formData.description.length > 500) {
      newErrors.description = "Description cannot exceed 500 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validate();
    if (!isValid) return;

    onSubmit(formData);

    if (!editingTask) {
      setFormData({
        title: "",
        description: "",
        status: "pending",
        priority: "medium",
        dueDate: "",
      });
    }
  };

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-blue-500";

  return (
    <form
      className="bg-white rounded-lg p-5 shadow-md mb-7"
      onSubmit={handleSubmit}
    >
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        {editingTask ? "Edit Task" : "Add New Task"}
      </h2>

      <div className="mb-4">
        <label htmlFor="title" className="block mb-1.5 text-sm font-medium text-gray-700">
          Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Finish DBMS assignment"
          className={inputClass}
        />
        {errors.title && <span className="block mt-1 text-xs text-red-600">{errors.title}</span>}
      </div>

      <div className="mb-4">
        <label htmlFor="description" className="block mb-1.5 text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows="3"
          value={formData.description}
          onChange={handleChange}
          placeholder="Optional details about the task"
          className={inputClass}
        />
        {errors.description && (
          <span className="block mt-1 text-xs text-red-600">{errors.description}</span>
        )}
      </div>

      <div className="flex flex-wrap gap-4 mb-2">
        <div className="flex-1 min-w-[140px]">
          <label htmlFor="status" className="block mb-1.5 text-sm font-medium text-gray-700">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex-1 min-w-[140px]">
          <label htmlFor="priority" className="block mb-1.5 text-sm font-medium text-gray-700">
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="flex-1 min-w-[140px]">
          <label htmlFor="dueDate" className="block mb-1.5 text-sm font-medium text-gray-700">
            Due Date
          </label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex gap-2.5 mt-2">
        <button
          type="submit"
          className="px-5 py-2 rounded-md text-sm font-medium bg-blue-500 text-white hover:bg-blue-600"
        >
          {editingTask ? "Update Task" : "Add Task"}
        </button>
        {editingTask && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="px-5 py-2 rounded-md text-sm font-medium bg-gray-200 text-gray-800 hover:bg-gray-300"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
