import React from "react";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks, loading, filter, onFilterChange, onEdit, onDelete, onStatusChange }) => {
  return (
    <div>
      <div className="flex items-center gap-2.5 mb-4">
        <label htmlFor="filter" className="text-sm text-gray-700">
          Filter by status:
        </label>
        <select
          id="filter"
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-md border border-gray-300 text-sm"
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {loading && <p className="text-center text-gray-500 mt-5">Loading tasks...</p>}

      {!loading && tasks.length === 0 && (
        <p className="text-center text-gray-500 mt-5">
          No tasks found. Add one above to get started!
        </p>
      )}

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {tasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
