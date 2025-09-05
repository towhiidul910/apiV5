"use client";
import React from "react";
import { useSimpleGetUsersQuery } from "@/api/simple/api";
import { useParams } from "next/navigation";
import Link from "next/link";

const OneUser = () => {
  const { fakeId } = useParams();
  const { data: users } = useSimpleGetUsersQuery();

  const user = users?.find((u) => u.fakeId === fakeId);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-lg">User not found 😢</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-700 p-4">
      <div className="max-w-md w-full bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
          <Link
            className="flex justify-end btn-active"
            href={`/advance.zod3/put/edit/${user.fakeId}`}
          >
            Edit
          </Link>
          <Link
            className="flex justify-end text-green-300 btn-active"
            href={"/advance.zod3/put"}
          >
            Users Page
          </Link>
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-sm opacity-80">ID: {user.fakeId}</p>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-gray-700 font-semibold">Language</h3>
            <p className="text-gray-600">{user.language}</p>
          </div>
          <div>
            <h3 className="text-gray-700 font-semibold">Bio</h3>
            <p className="text-gray-600">{user.bio}</p>
          </div>
          <div>
            <h3 className="text-gray-700 font-semibold">Version</h3>
            <p className="text-gray-600">{user.version}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OneUser;
