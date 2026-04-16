"use client";

import { useState } from "react";
import API from "../lib/api";
import { setToken } from "../lib/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AuthPage() {
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async () => {
    try {
      if (isLogin) {
        const res = await API.post("/auth/login", form);
        setToken(res.data.token);
        router.push("/");
      } else {
        await API.post("/auth/register", form);
        setIsLogin(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 space-y-4">
      <h1 className="text-2xl font-bold text-center">
        {isLogin ? "Login" : "Register"}
      </h1>

      <input
        placeholder="Email"
        className="w-full p-2 bg-gray-800 rounded"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full p-2 bg-gray-800 rounded"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-500 w-full p-2 rounded"
      >
        {isLogin ? "Login" : "Register"}
      </button>

      <div className="text-center text-sm">
        {isLogin ? (
          <>
            Don’t have an account?{" "}
            <button
              onClick={() => setIsLogin(false)}
              className="text-blue-400"
            >
              Register
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button
              onClick={() => setIsLogin(true)}
              className="text-blue-400"
            >
              Login
            </button>
          </>
        )}
      </div>

      {!isLogin && (
        <div className="text-center">
          <Link
            href="/register/admin"
            className="text-red-400 underline"
          >
            Register as ADMIN
          </Link>
        </div>
      )}
    </div>
  );
}