"use client";

export default function TaskItem({
  task,
  onToggle,
  onDelete,
}) {
  return (
    <div className="flex justify-between items-center bg-white p-4 rounded shadow mb-4">
      <div>
        <h2
          className={`text-lg ${
            task.completed
              ? "line-through text-gray-500"
              : ""
          }`}
        >
          {task.title}
        </h2>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onToggle(task.id)}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Complete
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}