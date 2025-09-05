"use client";
// using 5th router
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreateUserInput,  createUserSchema } from "@/types/schema/UserForm";
import { useAdvanceZodPostUserMutation } from "@/api/advance/zod.api";
import clsx from "clsx";
import { ErrorResponseType } from "@/types/type";





const UserForm = () => {
  const [createUser, { isLoading }] = useAdvanceZodPostUserMutation();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<CreateUserInput>({
    resolver: zodResolver(createUserSchema),
  });

  const fields: {
    name: keyof CreateUserInput;
    placeholder: string;
    type: string;
  }[] = [
    { name: "name", placeholder: "Name", type: "text" },
    { name: "language", placeholder: "Language", type: "text" },
    { name: "bio", placeholder: "Bio", type: "text" },
    { name: "version", placeholder: "version", type: "number" },
    { name: "fakeId", placeholder: "fakeId", type: "text" },
  ];


  const onSubmit = async (data: CreateUserInput) => {
    try {
      const parsedData = createUserSchema.parse(data);
      await createUser(parsedData).unwrap();
      reset();
    } catch (err) {
      console.error("error create user:", err);

      const errorData = err as ErrorResponseType;
      const backendField = errorData.data?.error?.field;
      const backendMsg = errorData.data?.error?.message ?? "Unknown error";

      if (backendField) {
        setError(backendField, { type: "server", message: backendMsg });
        // alert(` ${backendField}`);
      } else {
        alert(backendMsg);
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-4 bg-gray-100 rounded-lg shadow-md max-w-md mx-auto space-y-4"
    >
      {fields.map((f) => (
        <div key={f.name}>
          <input
            {...register(f.name)}
            type={f.type}
            placeholder={f.placeholder}
            className="border-2 border-black text-black m-1.5"
          />
          {errors[f.name] && (
            <p className="text-red-500">{errors[f.name]?.message}</p>
          )}
        </div>
      ))}
      <button
        type="submit"
        disabled={isLoading}
        className={clsx("btn btn-active", {
          "btn-error": errors,
          "btn-warning": isLoading,
          "btn-success": !isLoading,
        })}
      >
        {isLoading ? "Updating..." : "Update"}
      </button>
    </form>
  );
};

export default UserForm;
