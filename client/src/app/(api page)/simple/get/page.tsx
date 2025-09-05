"use client";

import React from "react";
import { useSimpleGetUsersQuery } from "@/api/simple/api";
import { User } from "@/types/prismaTypes";
import clsx from "clsx";

const SimpleGetPage = () => {
  const { data: users, isLoading, error } = useSimpleGetUsersQuery();
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-300">User List</h1>

      {isLoading && <p className="text-gray-500">Loading...</p>}

      {error && (
        <p className="text-red-500">
          {error instanceof Error ? error.message : "An error Occered"}
        </p>
      )}

      {users && users.length > 0 ? (
        <ul className=" grid gap-4 lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1">
          {users.map((user: User, index: number) => (
            <li
              key={user.fakeId}
              className={clsx(
                "p-4 bg-gray-800 rounded-lg shadow-md",
                index % 5 === 0 && "col-span-2",
                index % 11 === 0 && "col-span-3"
              )}
            >
              <h2 className="text-xl font-semibold text-gray-200">
                {user.name}
              </h2>
              <p className="text-gray-400">Language: {user.language}</p>
              <p className="text-gray-400">Bio: {user.bio}</p>
            </li>
          ))}
        </ul>
      ) : (
        !isLoading && !error && <p className="text-gray-300">No users found</p>
      )}
    </div>
  );
};

export default SimpleGetPage;
