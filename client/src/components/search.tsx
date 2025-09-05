"use client"
import React, { useState } from "react";
import { useAdvanceGetUserQuery } from "../api/advance/zod.api";
export default function UserList() {
  const [page, setPage] = useState(1);

  // Example: fetch users with pagination, search, and filter
  const { data: users, isLoading, error } = useAdvanceGetUserQuery({
    limit: 2,
    page,
    sortBy: "name",
    // order: "asc",
    // search: "spiderman",
    language: "Sindhi",
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Failed to load users</p>;

  return (
    <div>
      <h1 className="text-xl font-bold">Users</h1>
      <ul>
        {users?.map((u) => (
          <li key={u.id}>
            <strong>{u.name}</strong> — {u.language} (v{u.version})
          </li>
        ))}
      </ul>

      <button onClick={() => setPage((p) => p + 1)}>Next Page</button>
    </div>
  );
}
