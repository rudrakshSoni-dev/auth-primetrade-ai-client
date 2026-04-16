"use client";

import { Task } from "../types/task";

interface Props {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onToggle, onDelete }: Props) {
  return (
    <div className="flex justify-between items-center p-3 bg-gray-800 rounded mb-2">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
        />
        <span className={task.completed ? "line-through" : ""}>
          {task.title}
        </span>
      </div>

      <button
        onClick={() => onDelete(task.id)} // ✅ FIXED
        className="text-red-400"
      >
        Delete
      </button>
    </div>
  );
}