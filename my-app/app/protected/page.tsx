export default function Protected() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Protected Page</h1>
      <p className="text-gray-600">
        This page is protected by middleware. You should be redirected to login.
      </p>
    </div>
  );
}
