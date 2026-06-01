export const dynamic = "force-dynamic";

export default async function Page() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    cache: "no-store",
  });
  const data = await res.json();
  
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Server-Side Rendering (SSR)</h1>
      <p className="mb-4 text-gray-600">This page is rendered on every request (force-dynamic)</p>
      <pre className="bg-gray-100 p-4 rounded overflow-auto">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
