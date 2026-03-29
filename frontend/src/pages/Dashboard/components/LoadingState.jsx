// LoadingState - Loading state for Dashboard
const LoadingState = () => {
  return (
    <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center">
      <span className="loading loading-spinner loading-lg text-base-content/30"></span>
      <p className="mt-4 text-base-content/50">Loading dashboard...</p>
    </div>
  );
};

export default LoadingState;
