import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-dark-800/80 backdrop-blur border-b border-dark-700">
      <div className="flex h-full items-center justify-between px-6">
        <div className="flex items-center space-x-3">
          <span className="text-xl font-bold text-white">股市分析</span>
        </div>

        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-300 hover:text-white transition-colors">
          <Link href="/" className="hover:underline">
            大盘
          </Link>
          <Link href="/search" className="hover:underline">
            搜索
          </Link>
          <Link href="/watchlist" className="hover:underline">
            自选
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <button
            className="px-4 py-2 bg-dark-700 rounded-lg hover:bg-dark-600 transition-colors text-sm"
          >
            登录
          </button>
        </div>
      </div>
    </header>
  );
}