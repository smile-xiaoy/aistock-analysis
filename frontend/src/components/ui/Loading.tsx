type LoadingProps = {
  message?: string;
};

export default function Loading({ message = "加载中..." }: LoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="w-12 h-12 border-4 border-dark-700 border-t-accent rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-400 text-sm">{message}</p>
    </div>
  );
}