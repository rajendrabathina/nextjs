import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

type Post = {
  id: number;
  title: string;
  body: string;
};

export default async function Dashboard() {
  // Authentication check in server component
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  // Fetch posts data
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store",
  });
  const posts: Post[] = await res.json();

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {session.user.name}!</p>
      </div>
      
      <div className="grid gap-4">
        <h2 className="text-xl font-semibold">Recent Posts</h2>
        {posts.slice(0, 5).map((post) => (
          <Link 
            key={post.id} 
            href={`/dashboard/${post.id}`}
            className="block p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-blue-400 transition"
          >
            <h3 className="font-semibold text-blue-600 mb-2">
              {post.title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2">
              {post.body}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-6">
        <form action="/api/logout" method="POST">
          <button 
            type="submit"
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </form>
      </div>
    </div>
  );
}
