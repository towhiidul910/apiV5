"use client";
import { useSV3PatchUserMutation } from "@/api/advance/zod.api";
import { useSimpleGetUsersQuery } from "@/api/simple/api";
import ReusableUserForm2 from "@/components/Form.Zodv2";
import { UserBodyOptionalInputType,  userBodySchemaOptional,  } from "@/types/schema/zod.schema.for.patch.5";
import { useParams, useRouter } from "next/navigation";
import React from "react";
import { toast } from "react-toastify/unstyled";

const UpdateUserSV3 = () => {
  const router = useRouter();
  const { fakeId } = useParams();
  const { data: users, isFetching } = useSimpleGetUsersQuery();
  const [updateUser, { isLoading }] = useSV3PatchUserMutation();

  const user = users?.find((u) => u.fakeId === fakeId);

  const handleSuccess = (result?: UserBodyOptionalInputType) => {
    console.log("user update successfully:", result);
    toast.success(`User ${result?.name ?? "created"} successfully! 🎉`);
    router.back()
  };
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
    version: user.version as number | undefined,
  };
  if (!fakeId || Array.isArray(fakeId)) {
  return <p>Invalid user id</p>;
}

  return (
    <>
    <ReusableUserForm2
        onSubmit={async (data: UserBodyOptionalInputType): Promise<UserBodyOptionalInputType | void> => {
          const parsedData = userBodySchemaOptional.parse(data) 

          const result = await updateUser({ params: { fakeId }, body: parsedData }).unwrap(); // this  wark
          return result;
        }}
        defaultValues={defaultValues}
        submitLabel="Conform Edit"
        onSuccess={handleSuccess}
      />
    </>
  )
};

export default UpdateUserSV3;
