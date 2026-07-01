import React from "react";

const priorityBorderColor = {
  high: "border-l-red-500",
  medium: "border-l-orange-400",
  low: "border-l-green-500",
};

const statusBadgeColor = {
  pending: "bg-yellow-100 text-yellow-800",
  "in-progress": "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
};

const priorityBadgeColor = {
  high: "bg-red-100 text-red-700",
  medium: "bg-orange-100 text-orange-700",
  low: "bg-green-100 text-green-700",
};

const TaskItem = ({ task, onEdit, onDelete, onStatusChange }) => {
  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "No due date";

  const borderClass = priorityBorderColor[task.priority] || "border-l-gray-300";

  return (
    <div
      className={
        "bg-white rounded-lg p-4 shadow-md border-l-4 " + borderClass
      }
    >
      <div className="flex justify-between items-start gap-2">
        <h3 className="text-slate-800 font-semibold break-words">{task.title}</h3>
        <span
          className={
            "px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize whitespace-nowrap " +
            (statusBadgeColor[task.status] || "bg-gray-100 text-gray-700")
          }
        >
          {task.status}
        </span>
      </div>

      {task.description && (
        <p className="text-gray-600 text-sm my-2">{task.description}</p>
      )}

      <div className="flex justify-between items-center flex-wrap gap-1.5 text-sm text-gray-500 my-2.5">
        <span
          className={
            "px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize " +
            (priorityBadgeColor[task.priority] || "bg-gray-100 text-gray-700")
          }
        >
          {task.priority} priority
        </span>
        <span>📅 {formattedDate}</span>
      </div>

      <div className="flex flex-wrap gap-2 items-center mt-2.5">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className="px-2 py-1.5 rounded-md border border-gray-300 text-xs"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button
          onClick={() => onEdit(task)}
          className="px-3 py-1.5 rounded-md text-xs font-medium bg-orange-400 text-white hover:bg-orange-500"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="px-3 py-1.5 rounded-md text-xs font-medium bg-red-500 text-white hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
