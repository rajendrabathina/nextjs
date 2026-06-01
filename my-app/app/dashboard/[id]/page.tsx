import Link from "next/link";

type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

type Comment = {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
};

export default async function Post({ params }: { params: { id: string } }) {
  const [postRes, commentsRes] = await Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`, {
      cache: "no-store",
    }),
    fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}/comments`, {
      cache: "no-store",
    }),
  ]);

  const post: Post = await postRes.json();
  const comments: Comment[] = await commentsRes.json();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Link 
        href="/dashboard" 
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        ← Back to Dashboard
      </Link>

      <article className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <p className="text-gray-700 leading-relaxed">{post.body}</p>
        <div className="mt-4 text-sm text-gray-500">
          Post ID: {post.id} | User ID: {post.userId}
        </div>
      </article>

      <section className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">
          Comments ({comments.length})
        </h2>
        <div className="space-y-4">
          {comments.map((comment) => (
            <div 
              key={comment.id} 
              className="bg-white p-4 rounded border border-gray-200"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{comment.name}</h3>
                <span className="text-xs text-gray-500">{comment.email}</span>
              </div>
              <p className="text-gray-700 text-sm">{comment.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
