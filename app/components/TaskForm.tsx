"use client";

import { useState } from "react";

export default function TaskForm({ onAdd }: any) {
  const [title, setTitle] = useState("");

  const handleSubmit = async () => {
    if (!title) return;
    await onAdd(title);
    setTitle("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        className="flex-1 p-2 rounded bg-gray-800"
        placeholder="New task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={handleSubmit} className="bg-blue-500 px-4 rounded">
        Add
      </button>
    </div>
  );
}