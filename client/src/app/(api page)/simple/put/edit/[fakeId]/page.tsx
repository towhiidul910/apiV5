// app/edit/[id]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  useSimpleUpdateUserMutation,
  useSimpleGetUsersQuery,
} from "@/api/simple/api";

import React from "react";

const EditUserPage = () => {
  const router = useRouter();
  const { fakeId } = useParams();
  const { data: users } = useSimpleGetUsersQuery();
  const [updateUser, { isLoading }] = useSimpleUpdateUserMutation();

  // find the current user
  const user = users?.find((u) => u.fakeId === fakeId);

  const [name, setName] = useState("");
  const [language, setLanguage] = useState("");
  const [bio, setBio] = useState("");
  const [version, setVersion] = useState("");
  console.log(user);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setLanguage(user.language || "");
      setBio(user.bio || "");
      setVersion(user.version || "");
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      await updateUser({
        fakeId: user.fakeId,
        data: {
          name,
          language,
          bio,
          version: parseFloat(version),
        },
      }).unwrap();
      // router.push("/simple/put")
      router.back()
    } catch (error) {
      console.error("failed to update user:", error);
      alert("update failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 max-w-xl mx-auto">
      <h2 className="text-xl font-bold">Update User</h2>
      <input
        placeholder="name"
        type="text"
        className="border p-2 w-full"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="language"
        type="text"
        className="border p-2 w-full"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      />

      <input
        placeholder="bio"
        type="text"
        className="border p-2 w-full"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />

      <input
        placeholder="version"
        type="number"
        className="border p-2 w-full"
        value={version}
        onChange={(e) => setVersion(e.target.value)}
      />

      <button
        type="submit"
        className={` cursor-pointer  text-white px-4 py-2 rounded ${
          isLoading ? "bg-red-500" : "bg-blue-400"
        } `}
        disabled={isLoading}
        
      >
        {isLoading ? "Updating..." : "Update"}
      </button>
    </form>
  );
};

export default EditUserPage;
