import Loading from "@/components/ui/Loading";
import Card from "@/components/ui/Card";

export default function Home() {
  return (
    <main className="flex-1 overflow-auto p-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-6">大盘概览</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 上证指数 */}
          <Card className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-300">上证指数</h3>
                <p className="text-2xl font-bold text-white">--</p>
              </div>
              <Loading className="w-8 h-8" message="" />
            </div>
          </Card>
          
          {/* 深证指数 */}
          <Card className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-300">深证指数</h3>
                <p className="text-2xl font-bold text-white">--</p>
              </div>
              <Loading className="w-8 h-8" message="" />
            </div>
          </Card>
          
          {/* 创业板指数 */}
          <Card className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-300">创业板指数</h3>
                <p className="text-2xl font-bold text-white">--</p>
              </div>
              <Loading className="w-8 h-8" message="" />
            </div>
          </Card>
          
          {/* 科创50 */}
          <Card className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-300">科创50</h3>
                <p className="text-2xl font-bold text-white">--</p>
              </div>
              <Loading className="w-8 h-8" message="" />
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}