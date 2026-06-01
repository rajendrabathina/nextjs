export default async function ISRPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: { revalidate: 60 }
  });
  const posts = await res.json();
  
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Incremental Static Regeneration (ISR)</h1>
      <p className="mb-4 text-gray-600">
        This page is statically generated and revalidated every 60 seconds
      </p>
      <p className="mb-6 text-sm text-gray-500">
        Generated at: {new Date().toLocaleString()}
      </p>
      
      <div className="grid gap-4">
        {posts.slice(0, 10).map((post: { id: number; title: string; body: string }) => (
          <div key={post.id} className="border border-gray-200 p-4 rounded">
            <h2 className="font-semibold text-lg mb-2">{post.title}</h2>
            <p className="text-gray-600">{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
