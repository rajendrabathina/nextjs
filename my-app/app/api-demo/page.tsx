"use client";

import { useEffect, useState } from "react";

export default function APIDemo() {
  const [users, setUsers] = useState<{ id: number; name: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">API Routes Demo</h1>
      <p className="mb-4 text-gray-600">
        Fetching data from internal API route: /api/users
      </p>
      
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul className="space-y-2">
          {users.map((user) => (
            <li key={user.id} className="bg-gray-100 p-3 rounded">
              ID: {user.id} - Name: {user.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
