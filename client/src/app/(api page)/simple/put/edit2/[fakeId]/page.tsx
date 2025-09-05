// app/edit/[id]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  useSimpleUpdateUserMutation,
  useSimpleGetUsersQuery,
} from "@/api/simple/api";

export default function EditUserPage() {
  const router = useRouter();
  const { fakeId } = useParams();
  const { data: users, isLoading } = useSimpleGetUsersQuery();
  const [updateUser] = useSimpleUpdateUserMutation();

  // Find the current user
  const user = users?.find((u) => u.fakeId === fakeId);
  //   console.log("fakeId:", fakeId);
  const [formData, setFormData] = useState({
    name: "",
    language: "",
    bio: "",
    version: 1,
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        language: user.language || "",
        bio: user.bio || "",
        version: user.version ?? 1, // use nullish coalescing for numbers
      });
    }
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "version" ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      await updateUser({ fakeId: user.fakeId, data: formData }).unwrap(); // ✅ use real ID
      // unwrap() means if the await updateUser() success then do the stuff that came after that
      alert("User updated!");
      router.push("/simple/put");
    } catch (err) {
      console.error("Failed to update:", err);
      alert("Failed to update user");
    }
  };

  if (isLoading || !user) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Edit User</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="border p-2 w-full"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
        />
        <input
          className="border p-2 w-full"
          name="language"
          value={formData.language}
          onChange={handleChange}
          placeholder="Language"
        />

        <textarea
          className="border p-2 w-full"
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          placeholder="Bio"
        />
        <input
          className="border p-2 w-full"
          type="number"
          name="version"
          value={formData.version}
          onChange={handleChange}
          placeholder="Version"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Update User
        </button>
      </form>
    </div>
  );
}
