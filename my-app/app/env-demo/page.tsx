export default async function EnvDemo() {
  // Server-side: Can access all environment variables
  const apiUrl = process.env.API_URL;
  const secretKey = process.env.SECRET_KEY;
  const publicAppName = process.env.NEXT_PUBLIC_APP_NAME;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Environment Variables Demo</h1>

      <div className="space-y-6">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
          <h2 className="text-xl font-semibold mb-3">Server-Side Variables</h2>
          <p className="text-sm text-gray-600 mb-3">
            These are only accessible on the server (not exposed to browser)
          </p>
          <div className="bg-white p-3 rounded font-mono text-sm space-y-2">
            <div><strong>API_URL:</strong> {apiUrl}</div>
            <div><strong>SECRET_KEY:</strong> {secretKey}</div>
          </div>
        </div>

        <div className="bg-green-50 border-l-4 border-green-500 p-4">
          <h2 className="text-xl font-semibold mb-3">Public Variables (Client & Server)</h2>
          <p className="text-sm text-gray-600 mb-3">
            Variables starting with NEXT_PUBLIC_ are exposed to the browser
          </p>
          <div className="bg-white p-3 rounded font-mono text-sm space-y-2">
            <div><strong>NEXT_PUBLIC_APP_NAME:</strong> {publicAppName}</div>
            <div><strong>NEXT_PUBLIC_API_VERSION:</strong> {process.env.NEXT_PUBLIC_API_VERSION}</div>
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
          <h3 className="font-semibold mb-2">📝 Important Notes:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Server variables are only available in Server Components and API Routes</li>
            <li>Only <code className="bg-gray-200 px-1 rounded">NEXT_PUBLIC_*</code> variables are exposed to the browser</li>
            <li>Never put secrets in <code className="bg-gray-200 px-1 rounded">NEXT_PUBLIC_*</code> variables</li>
            <li>Restart dev server after changing .env.local</li>
          </ul>
        </div>

        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-semibold mb-2">.env.local file:</h3>
          <pre className="text-xs bg-white p-3 rounded overflow-auto">
{`# Server-side only
API_URL=https://jsonplaceholder.typicode.com
SECRET_KEY=my-secret-key-123

# Client & Server (exposed to browser)
NEXT_PUBLIC_APP_NAME=My Next.js App
NEXT_PUBLIC_API_VERSION=v1`}
          </pre>
        </div>
      </div>
    </div>
  );
}
