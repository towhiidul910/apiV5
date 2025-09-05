"use client";
import { useSimpleGetUsersQuery } from "@/api/simple/api";
import clsx from "clsx";
import Link from "next/link";
import React, { useState } from "react";

const UpdateUser = () => {
  const { data: users, isLoading, error } = useSimpleGetUsersQuery();

  // This will control the number in the URL (can be "", 2, or 3)
  const [editNumber, setEditNumber] = useState("");

  // Cycle between "", "2", "3"
  const toggleEditNumber = () => {
    setEditNumber((prev) => {
      if (prev === "") return "2";
      if (prev === "2") return "3";
      return "";
    });
  };
  
  const getButtonText = () => {
    switch (editNumber) {
      case "":
        return "Edit (Default)";
      case "2":
        return "Edit version 2";
      case "3":
        return "Edit version 3";
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center">Editable User List</h1>
      
      {/* Toggle Button */}

      <div className="text-center mb-4">
        <button
          onClick={toggleEditNumber}
          className={clsx("px-4 py-2 rounded text-white transition-all cursor-pointer", {
            "bg-blue-600 hover:bg-blue-500": editNumber === "",
            "bg-green-600 hover:bg-green-500": editNumber === "2",
            "bg-pink-600 hover:bg-pink-500": editNumber === "3",
            
          })}
        >
          {/* className={` text-white px-4 py-2 rounded  transition ${
            editNumber === "2"
              ? "bg-blue-500 hover:bg-blue-600"
              : editNumber === "3"
              ? "bg-green-500 hover:bg-green-600"
              : "bg-fuchsia-500 hover:bg-fuchsia-600"
          }`} */}
          {/* Toggle Edit Number: {editNumber || "None"} */}
          {getButtonText()}
        </button>
      </div>

      {isLoading && <p>Loading...</p>}
      {error && (
        <p className="text-red-400">
          {error instanceof Error ? error.message : "An error occurred"}
        </p>
      )}

      {users && users.length > 0 ? (
        <ul className="grid items-start lg:grid-cols-4 md:grid-cols-3 gap-2 md:grid-flow-row-dense">
          {users.map((user) => (
            <li key={user.fakeId} className="border border-amber-50 p-1 m-1">
              <Link
                className="flex justify-end text-green-300"
                href={`/advance.zod3/put/edit${editNumber}/${user.fakeId}`}
              >
                Edit
              </Link>
              <Link
                className="flex justify-end text-green-300"
                href={`/user/${user.fakeId}`}
              >
                Profile
              </Link>
              <Link
                className="flex justify-end text-green-300"
                href={`/advance.zodSV3/patch/${user.fakeId}`}
              >
                patch V3
              </Link>
              <p>
                Name: <span>{user.name}</span>
              </p>
              <p>
                Language: <span>{user.language}</span>
              </p>
              <p className="line-clamp-2">
                Bio: <span>{user.bio}</span>
              </p>
              <p className="line-clamp-2">
                Version: <span>{user.version}</span>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        !isLoading && !error && <p>No Users found</p>
      )}
    </div>
  );
};

export default UpdateUser;
