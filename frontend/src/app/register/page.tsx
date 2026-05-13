"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("密码长度至少8位");
      return;
    }
    setLoading(true);
    try {
      await register(email, password, name || undefined);
      router.push("/");
    } catch (err: any) {
      setError(err.message || "注册失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <h2 className="text-2xl font-bold text-white mb-6">注册</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded text-sm">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm text-gray-400 mb-1">用户名（可选）</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-dark-700 border border-dark-600 rounded px-4 py-2 text-white focus:outline-none focus:border-accent"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">邮箱</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-dark-700 border border-dark-600 rounded px-4 py-2 text-white focus:outline-none focus:border-accent"
            required
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">密码（至少8位）</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-dark-700 border border-dark-600 rounded px-4 py-2 text-white focus:outline-none focus:border-accent"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-accent text-white py-2 rounded font-medium hover:bg-blue-600 disabled:opacity-50 transition-colors"
        >
          {loading ? "注册中..." : "注册"}
        </button>
        <p className="text-sm text-gray-500 text-center">
          已有账户？{" "}
          <Link href="/login" className="text-accent hover:underline">
            登录
          </Link>
        </p>
      </form>
    </div>
  );
}
