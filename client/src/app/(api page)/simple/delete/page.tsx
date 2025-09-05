"use client";
import React from "react";
import {
  useSimpleDeleteUserMutation,
  useSimpleGetUsersQuery,
} from "@/api/simple/api";

const SimpleDelete = () => {
  const { data: users, isLoading, isError } = useSimpleGetUsersQuery();
  const [deleteUser, { isLoading: isDeleting }] = useSimpleDeleteUserMutation();

  if (isLoading) return <p>Loading users...</p>;
  if (isError) return <p>Something went wrong!</p>;

  const handleDelete = async (fakeId: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      await deleteUser(fakeId).unwrap();
      alert("user deleted successfully!");
    } catch (error) {
      console.error("Deleting error", error);
      alert("Failed to delete user.");
    }
  };
  return (
    <div className="space-y-4">
      {users?.map((user) => (
        <div
          key={user.fakeId}
          className="p-4 rounded-lg shadow bg-white flex justify-between items-center"
        >
          <div>
            <p className="font-bold text-black">{user.name}</p>
            <p className="font-bold text-black">{user.fakeId}</p>

            <p className="text-sm text-gray-600">{user.language}</p>
          </div>
          <button
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            onClick={() => handleDelete(user.fakeId)}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "delete"}
          </button>
        </div>
      ))}
    </div>
  );
};

export default SimpleDelete;
