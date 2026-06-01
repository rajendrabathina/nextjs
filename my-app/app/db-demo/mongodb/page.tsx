"use client";

import { useState, useEffect } from "react";

interface Post {
  _id: string;
  title: string;
  content: string;
  author: string;
  tags: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function MongoDBDemo() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author: "",
    tags: "",
    published: false,
  });

  // Fetch posts
  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("/api/mongodb/posts");
      const data = await res.json();

      if (data.success) {
        setPosts(data.posts);
      } else {
        setError(data.error);
      }
    } catch (err: any) {
      setError("Failed to fetch posts: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Create post
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const postData = {
        ...formData,
        tags: formData.tags.split(",").map((t) => t.trim()).filter(Boolean),
      };

      const res = await fetch("/api/mongodb/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Post created successfully!");
        setFormData({ title: "", content: "", author: "", tags: "", published: false });
        fetchPosts(); // Refresh list
      } else {
        alert("Error: " + data.error);
      }
    } catch (err: any) {
      alert("Failed to create post: " + err.message);
    }
  };

  // Delete post
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      const res = await fetch(`/api/mongodb/posts/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        alert("Post deleted!");
        fetchPosts(); // Refresh list
      } else {
        alert("Error: " + data.error);
      }
    } catch (err: any) {
      alert("Failed to delete post: " + err.message);
    }
  };

  // Toggle published status
  const togglePublished = async (post: Post) => {
    try {
      const res = await fetch(`/api/mongodb/posts/${post._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !post.published }),
      });

      const data = await res.json();

      if (data.success) {
        fetchPosts(); // Refresh list
      } else {
        alert("Error: " + data.error);
      }
    } catch (err: any) {
      alert("Failed to update post: " + err.message);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">MongoDB Database Demo</h1>
      <p className="text-gray-600 mb-6">Blog posts management with MongoDB</p>

      {/* Setup Instructions */}
      <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
        <h3 className="font-bold mb-2">📋 Setup Required:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Install: <code className="bg-green-100 px-1">npm install mongodb</code></li>
          <li>Setup MongoDB (local or MongoDB Atlas)</li>
          <li>Add env vars: MONGODB_URI, MONGODB_DB</li>
          <li>Collection 'posts' will be created automatically</li>
        </ol>
      </div>

      {/* Create Post Form */}
      <div className="bg-white border rounded-lg p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Create New Blog Post</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Post Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full border rounded px-3 py-2"
            required
          />
          <textarea
            placeholder="Post Content"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            className="w-full border rounded px-3 py-2 h-32"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Author Name"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="text"
              placeholder="Tags (comma-separated)"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="border rounded px-3 py-2"
            />
          </div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.published}
              onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
            />
            <span>Publish immediately</span>
          </label>
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            Create Post
          </button>
        </form>
      </div>

      {/* Posts List */}
      <div className="bg-white border rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Blog Posts ({posts.length})</h2>
          <button
            onClick={fetchPosts}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Refresh
          </button>
        </div>

        {loading && <p className="text-gray-500">Loading...</p>}

        {error && (
          <div className="bg-red-50 border border-red-200 p-4 rounded">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <p className="text-gray-500">No posts found. Create one above!</p>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post._id}
                className="border rounded-lg p-4 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{post.title}</h3>
                    <p className="text-sm text-gray-500">
                      By {post.author} • {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => togglePublished(post)}
                      className={`px-3 py-1 rounded text-sm ${
                        post.published
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {post.published ? "Published" : "Draft"}
                    </button>
                    <button
                      onClick={() => handleDelete(post._id)}
                      className="text-red-600 hover:text-red-800 text-sm px-2"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-gray-700 mb-2">{post.content}</p>
                {post.tags.length > 0 && (
                  <div className="flex gap-2 flex-wrap">
                    {post.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
