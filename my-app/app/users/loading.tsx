export default function Loading() {
  return (
    <div className="p-8">
      <div className="animate-pulse">
        <p className="text-lg font-semibold text-blue-600">Loading users...</p>
        <div className="mt-4 space-y-2">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>
      </div>
    </div>
  );
}
