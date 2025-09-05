"use client";
import React, { useState } from "react";
import { useSimplePostUserMutation } from "@/api/simple/api";

const CreateSimpleUserForm = () => {
  const [name, setName] = useState("");
  const [language, setLanguage] = useState("");
  const [fakeId, setFakeId] = useState("");
  const [bio, setBio] = useState("");
  const [version, setVersion] = useState("");

  const [createUser, { isLoading, isError, isSuccess }] =
    useSimplePostUserMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createUser({
        name,
        language,
        fakeId,
        bio,
        version: parseFloat(version),
      }).unwrap();
      alert("User created successfully");
      // reset form
      setName("");
      setLanguage("");
      setFakeId("");
      setBio("");
      setVersion("");
    } catch (error) {
      console.log("error create user:", error);
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-gray-100 rounded-lg shadow-md max-w-md mx-auto space-y-4"
    >
      <input
        className="border-2 border-black text-black m-1.5"
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="border-2 border-black text-black m-1.5"
        type="text"
        placeholder="Language"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      />
      <input
        className="border-2 border-black text-black m-1.5"
        type="text"
        placeholder="FakeId"
        value={fakeId}
        onChange={(e) => setFakeId(e.target.value)}
      />
      <input
        className="border-2 border-black text-black m-1.5"
        type="text"
        placeholder="Bio"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />
      <input
        className="border-2 border-black text-black m-1.5"
        type="number"
        placeholder="Value"
        value={version}
        onChange={(e) => setVersion(e.target.value)}
      />
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-500 text-white p-2 rounded"
      >
        {isLoading ? "Creating..." : "Create User"}
      </button>
      {isError && <p className="text-red-500">Error creating user</p>}
      {isSuccess && (
        <p className="text-green-500">User created successfully!</p>
      )}
    </form>
  );
};

export default CreateSimpleUserForm;
