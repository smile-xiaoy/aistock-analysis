type ErrorStateProps = {
  message: string;
  onRetry?: () => void;
};

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="w-16 h-16 flex items-center justify-center bg-dark-700 rounded-full mb-4">
        <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="mb-2 text-lg font-semibold text-white">{message}</h3>
      {onRetry && (
        <button
          className="mt-6 px-6 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg transition-colors font-medium"
          onClick={onRetry}
        >
          重试
        </button>
      )}
    </div>
  );
}