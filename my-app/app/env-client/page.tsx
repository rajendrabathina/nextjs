"use client";

export default function EnvClient() {
  // Client-side: Only NEXT_PUBLIC_ variables are accessible
  const appName = process.env.NEXT_PUBLIC_APP_NAME;
  const apiVersion = process.env.NEXT_PUBLIC_API_VERSION;
  
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Client-Side Environment Variables</h1>

      <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-6">
        <h2 className="text-xl font-semibold mb-3">Accessible in Client Components</h2>
        <p className="text-sm text-gray-600 mb-3">
          This is a Client Component (uses "use client")
        </p>
        <div className="bg-white p-3 rounded font-mono text-sm space-y-2">
          <div><strong>NEXT_PUBLIC_APP_NAME:</strong> {appName}</div>
          <div><strong>NEXT_PUBLIC_API_VERSION:</strong> {apiVersion}</div>
        </div>
      </div>

      <div className="bg-red-50 border-l-4 border-red-500 p-4">
        <h3 className="font-semibold mb-2">⚠️ Security Warning</h3>
        <p className="text-sm">
          In Client Components, trying to access non-NEXT_PUBLIC_ variables will return undefined.
          This protects your secrets from being exposed to the browser.
        </p>
      </div>
    </div>
  );
}
