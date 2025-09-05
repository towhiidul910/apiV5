"use client";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useSimplePostUserMutation } from "@/api/simple/api";
import clsx from "clsx";

const CreateSimpleUser = () => {
  const router = useRouter();
  const [createUser, { isLoading }] = useSimplePostUserMutation();

  const [formData, setFormData] = useState({
    name: "",
    language: "",
    bio: "",
    version: 1,
    fakeId: "",
  });

  const fields = [
    { name: "name", placeholder: "Name", type: "text" },
    { name: "language", placeholder: "Language", type: "text" },
    { name: "bio", placeholder: "Bio", type: "text" },
    { name: "version", placeholder: "version", type: "number" },
    { name: "fakeId", placeholder: "fakeId", type: "text" },
  ];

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
    try {
      await createUser(formData).unwrap();
      setFormData({ name: "", language: "", bio: "", version: 1, fakeId: "" });
    } catch (error) {
      console.error("error create user:", error);
    }
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="p-4 bg-gray-100 rounded-lg shadow-md max-w-md mx-auto space-y-4"
      >
        {fields.map((field) => (
          <input
            type={field.type}
            placeholder={field.placeholder}
            key={field.name}
            name={field.name}
            value={formData[field.name as keyof typeof formData]}
            onChange={handleChange}
            className="border-2 border-black text-black m-1.5"
          />
        ))}
        <button
          type="submit"
          disabled={isLoading}
          className={clsx("btn btn-active", {
            "btn-warning": isLoading,
            "btn-success": !isLoading,
          })}
        >
          {/* className={`btn btn-active  ${
            isLoading ? " btn-warning" : " btn-success"
          }`} */}
          {isLoading ? "Updating..." : "Update"}
        </button>
      </form>
    </div>
  );
};

export default CreateSimpleUser;
