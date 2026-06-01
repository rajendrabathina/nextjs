export default async function Users() {
  // Simulate slow loading to see loading.tsx in action
  await new Promise((resolve) => setTimeout(resolve, 2000));
  
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });
  const users = await res.json();

  return (
    <ul>
      {users.map((u: { id: number; name: string }) => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}
