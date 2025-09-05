"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  useSimpleUpdateUserMutation,
  useSimpleGetUsersQuery,
} from "@/api/simple/api";
import { CreateUserInput } from "@/types/schema/UserForm";

export default function EditUserPage() {
  const router = useRouter();
  const { fakeId } = useParams();
  const { data: users } = useSimpleGetUsersQuery();
  const [updateUser, { isLoading }] = useSimpleUpdateUserMutation();

  const user = users?.find((u) => u.fakeId === fakeId);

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
        version: user.version ?? 1,
      });
    }
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    e.preventDefault();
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
      await updateUser({ fakeId: user.fakeId, data: formData }).unwrap();

      router.back();
    } catch (error) {
      console.error("Failed to update:", error);
      alert("Failed to update user");
    }
  };

  // const fields = [
  //   { name: "name", placeholder: "Name", type: "text" },
  //   { name: "language", placeholder: "Language", type: "text" },
  //   { name: "bio", placeholder: "Bio", type: "text" },
  //   { name: "version", placeholder: "Version", type: "number" },
  // ];
    type typeOfFields = {
      name: keyof CreateUserInput;
      placeholder: string;
      type: string;
    };
  
    const fields: typeOfFields[] = [
      { name: "name", placeholder: "Name", type: "text" },
      { name: "language", placeholder: "Language", type: "text" },
      { name: "bio", placeholder: "Bio", type: "text" },
      { name: "version", placeholder: "Version", type: "number" },
      { name: "fakeId", placeholder: "fakeId", type: "text" },
    ];

  return (
    <div className="space-y-4 p-4 max-w-xl mx-auto">
      <h1 className="text-xl font-bold">Edit User</h1>
      <form onSubmit={handleSubmit} className="mb-2">
        {fields.map((field) => (
          <input
            key={field.name}
            name={field.name}
            type={field.name}
            placeholder={field.placeholder}
            value={formData[field.name as keyof typeof formData]}
            className="border p-2 w-full mb-2"
            onChange={handleChange}
          />
        ))}
        <button
          type="submit"
          className={`btn btn-active  ${
            isLoading ? " btn-warning" : " btn-success"
          }`}
          disabled={isLoading}
        >
          {isLoading ? "Updating..." : "Update"}
        </button>
      </form>
    </div>
  );
}
