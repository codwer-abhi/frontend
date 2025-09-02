const LoadingSpinner = () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
        <div className="text-white text-xl font-semibold">Loading Dashboard...</div>
      </div>
    </div>
  );

  export default LoadingSpinner;