"use client";

import { useRouter } from "next/navigation";

export default function NavigationDemo() {
  const router = useRouter();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Navigation Demo</h1>
      
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold mb-2">Programmatic Navigation</h2>
          <button
            onClick={() => router.push("/about")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mr-2"
          >
            Go to About
          </button>
          <button
            onClick={() => router.push("/users")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mr-2"
          >
            Go to Users
          </button>
          <button
            onClick={() => router.back()}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
