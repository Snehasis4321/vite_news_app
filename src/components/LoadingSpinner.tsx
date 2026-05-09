function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-16">
      <div
        role="status"
        aria-label="Loading articles"
        className="h-8 w-8 animate-spin rounded-full border-[3px] border-gray-200 border-t-red-600 dark:border-gray-700 dark:border-t-red-500"
      />
    </div>
  );
}

export default LoadingSpinner;
