"use client";

import { useState } from "react";
import API from "../../lib/api";
import { useRouter } from "next/navigation";

export default function AdminRegister() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", {
        email: form.email,
        password: form.password,
        role: "ADMIN",
      });

      router.push("/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 space-y-4">
      <h1 className="text-2xl font-bold text-center text-red-400">
        Admin Registration
      </h1>

      <input
        placeholder="Email"
        className="w-full p-2 bg-gray-800 rounded"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full p-2 bg-gray-800 rounded"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <button
        onClick={handleRegister}
        className="bg-red-500 w-full p-2 rounded"
      >
        Register as Admin
      </button>
    </div>
  );
}