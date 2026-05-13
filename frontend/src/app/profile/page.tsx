"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import Loading from "@/components/ui/Loading";

export default function ProfilePage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [loading, user, router]);

  if (loading) return <Loading message="加载中..." />;
  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6">个人中心</h2>

      <div className="bg-dark-800 rounded-lg border border-dark-700 p-6 mb-6">
        <h3 className="text-lg font-medium text-white mb-4">账户信息</h3>
        <div className="space-y-2 text-sm">
          <div className="flex">
            <span className="text-gray-400 w-24">用户名</span>
            <span className="text-white">{user.name || "未设置"}</span>
          </div>
          <div className="flex">
            <span className="text-gray-400 w-24">邮箱</span>
            <span className="text-white">{user.email}</span>
          </div>
          <div className="flex">
            <span className="text-gray-400 w-24">注册时间</span>
            <span className="text-white">
              {new Date(user.createdAt).toLocaleDateString("zh-CN")}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={logout}
        className="px-6 py-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors text-sm"
      >
        退出登录
      </button>
    </div>
  );
}
