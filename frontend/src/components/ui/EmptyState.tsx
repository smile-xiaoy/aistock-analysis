type EmptyStateProps = {
  message?: string;
};

export default function EmptyState({ message = "暂无数据" }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="w-16 h-16 flex items-center justify-center bg-dark-700 rounded-full mb-4">
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.206 8.806a3 3 0 014.242 0l1.294 1.294a3 3 0 014.242 0L19.5 11.293a3 3 0 01-4.243 0l-.879.879-1.06-1.06a1 1 0 00-1.415 0l-.636.636-1.06-1.06a1 1 0 00-1.415 0l-.636.636-.879-.879a3 3 0 01-4.242 0L4.95 8.806a3 3 0 010-4.242z" />
        </svg>
      </div>
      <p className="text-gray-400">{message}</p>
    </div>
  );
}