"use client";
import ReusableUserForm from "@/components/Form.Zod";
import { useAdvanceZodPostUserMutation } from "@/api/advance/zod.api";
import { CreateUserInput} from "@/types/schema/UserForm";
// import router  from "next/router";
import { useRouter } from "next/navigation";

export default function CreateUserPage() {
  const [createUser] = useAdvanceZodPostUserMutation();
  const router = useRouter();
  return (
    <ReusableUserForm
      submitLabel="Create"
      onSubmit={async (data: CreateUserInput) => {
        // const parsedData = createUserSchema.safeParse(data);
        const result = await createUser(data).unwrap();
        console.log("the fucking result", result);
        return result; // send this to onSuccess
      }}
      onSuccess={(result) => {
        console.log("Created User:", result)
        if (result?.fakeId) {
          router.push("/simple/get");
        } 
        
      }}
      onError={(error) => console.error("submit failed", error)}
    >
      <p>fuck you</p>
    </ReusableUserForm>
  );
}
