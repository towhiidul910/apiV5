"use client"
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { simpleUserSchema, SimpleUserType } from "@/lib/zodSchema/zodSchema";
import { useSimplePostUserMutation } from "@/api/simple/api";

export default function Form() {
  const [postUser, { isLoading, isSuccess, isError, error }] = useSimplePostUserMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SimpleUserType>({
    resolver: zodResolver(simpleUserSchema),
  });

  const onSubmit = async (data: SimpleUserType) => {
    try {
      await postUser(data).unwrap();
      alert("User created successfully!");
      reset();
    } catch (err) {
      console.error("Failed to create user:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto p-4 space-y-4">
      {/* Fields same as before */}
      {/* ... name, language, bio, version inputs ... */}

      <button
        type="submit"
        className={`px-4 py-2 rounded text-white ${isLoading ? "bg-yellow-600" : "bg-green-600"}`}
        disabled={isLoading}
      >
        {isLoading ? "Creating..." : "Create User"}
      </button>

      {isSuccess && <p className="text-green-500">Success!</p>}
      {isError && <p className="text-red-600">Error: {JSON.stringify(error)}</p>}
    </form>
  );
}
