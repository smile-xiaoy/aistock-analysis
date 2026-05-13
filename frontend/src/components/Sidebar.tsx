import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-dark-800 border-r border-dark-700">
      <div className="px-4 py-6">
        <h2 className="text-lg font-semibold text-white mb-6">我的自选股</h2>
        
        <div className="text-center py-8 text-gray-500">
          <p>登录后查看自选股</p>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-2">
          </div>
        </div>
      </div>
    </aside>
  );
}