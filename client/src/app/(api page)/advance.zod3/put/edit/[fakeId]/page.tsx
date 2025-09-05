"use client";
import React from "react";
import {
  useSimpleUpdateUserMutation,
  useSimpleGetUsersQuery,
} from "@/api/simple/api";
import { useParams, useRouter } from "next/navigation";
import ReusableUserForm from "@/components/Form.Zod";
import { CreateUserInput, CreateUserOutput, createUserSchema } from "@/types/schema/UserForm";
import { toast } from "react-toastify";

const EditUserPage = () => {
  const router = useRouter();
  const { fakeId } = useParams();
  const { data: users, isFetching  } = useSimpleGetUsersQuery();
  const [updateUser, { isLoading }] = useSimpleUpdateUserMutation();

  const user = users?.find((u) => u.fakeId === fakeId);

  const handleSuccess = (result?: CreateUserOutput) => {
    console.log("User create successfully:", result);
    toast.success(`User ${result?.name ?? "created"} successfully! 🎉`);
    router.back()
  }


  if (isFetching) {
    return <p>data is fetching....</p>
  }
  if (isLoading) {
    return <p>Loading...</p>;
  }
  if (!user) {
    return <p>User not found</p>;
  }

  const defaultValues = {
    name: user.name,
    fakeId: user.fakeId,
    language: user.language,
    bio: user.bio,
    version: user.version,
  };
  console.log(user.name);

  return (
    <>
      <ReusableUserForm
        onSubmit={async (data: CreateUserInput): Promise<CreateUserOutput | void> => {
          const parsedData = createUserSchema.parse(data) 

          const result = await updateUser({ fakeId: user.fakeId, data: parsedData }).unwrap(); // this  wark
          return result;
        }}
        defaultValues={defaultValues}
        submitLabel="Conform Edit"
        onSuccess={handleSuccess}
      />
    </>
  );
};

export default EditUserPage;
