function LoadingMessage({ children }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
      {children}
    </div>
  );
}

export default LoadingMessage;
