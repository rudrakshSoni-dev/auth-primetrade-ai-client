"use client";

import { useEffect, useState } from "react";
import API from "./lib/api";
import { useAuthRedirect } from "./lib/hooks";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";

export default function Home() {
  useAuthRedirect();

  const [tasks, setTasks] = useState<any[]>([]);
  const [page, setPage] = useState(1);

  const fetchTasks = async () => {
    try {
      const res = await API.get(`/tasks?page=${page}&limit=10`);

      // ✅ FIX: correct response key
      setTasks(res.data.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [page]);

  const addTask = async (title: string) => {
    await API.post("/tasks", { title });
    fetchTasks();
  };

const toggleTask = async (task: any) => {
  // ✅ Optimistic update (instant UI change)
  setTasks((prev: any[]) =>
    prev.map((t) =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    )
  );

  try {
    await API.patch(`/tasks/${task.id}`, {
      completed: !task.completed,
    });
  } catch (err) {
    console.error(err);

    // ❗ rollback if API fails
    setTasks((prev: any[]) =>
      prev.map((t) =>
        t.id === task.id ? { ...t, completed: task.completed } : t
      )
    );
  }
};

  const deleteTask = async (id: string) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div>
      <TaskForm onAdd={addTask} />

      {tasks.length === 0 && (
        <p className="text-gray-400">No tasks yet</p>
      )}

      {tasks.map((task: any) => (
        <TaskCard
          key={task.id}            // ✅ FIX
          task={task}
          onToggle={toggleTask}
          onDelete={() => deleteTask(task.id)} // ✅ FIX
        />
      ))}

      <div className="flex justify-between mt-4">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))} // ✅ prevent page 0
        >
          Prev
        </button>
        <button onClick={() => setPage((p) => p + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}