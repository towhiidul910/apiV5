"use client";
import { useSimpleGetUsersQuery } from "@/api/simple/api";
import clsx from "clsx";
import { p } from "framer-motion/client";
import Link from "next/link";
import React, { useState } from "react";

const PatchUser = () => {
  const { data: users, isLoading, error } = useSimpleGetUsersQuery();
  const [editNumber, setEditNumber] = useState("");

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
      <div className="text-center mb-4">
        <button
          onClick={toggleEditNumber}
          className={clsx(
            "px-4 py-2 rounded text-white transition-all cursor-pointer",
            {
              "bg-blue-600 hover:bg-blue-500": editNumber === "",
              "bg-green-600 hover:bg-green-500": editNumber === "2",
              "bg-pink-600 hover:bg-pink-500": editNumber === "3",
            }
          )}
        >
          {getButtonText()}
        </button>
      </div>

      {isLoading && <p>Loading...</p>}
      {
        error && (
          <p className="text-red-400">
          {error instanceof Error ? error.message : "An error occurred"}
        </p>
        )
      }

      
    </div>
  );
};

export default PatchUser;
