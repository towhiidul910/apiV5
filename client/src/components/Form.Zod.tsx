"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { ZodTypeAny, ZodNumber, ZodBoolean, ZodDate } from "zod";

import {
  createUserSchema,
  CreateUserInput,
  CreateUserOutput,
} from "@/types/schema/UserForm";
import {  ErrorResponseType } from "@/types/type";

// Props
interface ReusableUserForm {
  defaultValues?: Partial<CreateUserInput>;
  onSubmit: (data: CreateUserInput) => Promise<CreateUserOutput | void>; // what dose it all mean
  submitLabel?: string; // what is this
  onSuccess?: (result?: CreateUserOutput) => void;
  onError?: (err: unknown) => void;
  children?: React.ReactNode;
}

const ReusableUserForm = ({
  defaultValues,
  onSubmit, // still dong get it , what happens in one submit,
  submitLabel = "save", // what dose it for and why we "= "save"",
  onSuccess,
  onError,
  children,
}: ReusableUserForm) => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateUserInput>({
    resolver: zodResolver(createUserSchema),
    defaultValues: defaultValues as Partial<CreateUserInput> | undefined,
  });

  useEffect(() => {
    if (defaultValues) reset(defaultValues as Partial<CreateUserInput>);
  }, [defaultValues, reset]);

  const extractFieldFromBackendError = (
    //! i should give it special treatment
    err: unknown
  ): keyof CreateUserInput | undefined => {
    const e = err as ErrorResponseType;
    const field = e?.data?.error?.field;
    if (!field) return undefined;
    if (Array.isArray(field)) return field[0] as keyof CreateUserInput;
    return field as keyof CreateUserInput;
  };





  const handleFormSubmit = async (data: CreateUserInput) => {
    try {
      // data is already validated by resolver; still safe to parse if you want:
      const parsed = createUserSchema.parse(data);
      const result = await onSubmit(parsed);
      console.log("sake:",result);
      reset();
      onSuccess?.(result as CreateUserOutput | undefined); // ?
    } catch (err) {
      onError?.(err); // what is it mean , what if we dont use it
      const backendField = extractFieldFromBackendError(err);
      const backendMsg =
        (err as ErrorResponseType)?.data?.error?.message ??
        (err as Error)?.message ??
        "unknown error"; // what does type as Error mean

      if (backendField) {
        setError(backendField, { type: "server", message: backendMsg });
      } else {
        // fallback: global alert (or use a toast)
        // avoid alert in prod — replace with your toast
        alert(backendMsg);
      }
    }
  };

  const getRegisterOptions = (schema: ZodTypeAny) => {
    if (schema instanceof ZodNumber) {
      return { valueAsNumber: true };
    }
    if (schema instanceof ZodBoolean) {
      return { value: undefined };
    }
    if (schema instanceof ZodDate) {
      return { valueAsDate: true };
    }

    return {};
  };

  // type role = "name" | "language" | "fakeId" | "bio" | "version"

  type typeOfFields = {
    // name: role; //// works
    name: keyof CreateUserInput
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

    const fields2 = [
    { name: "name", placeholder: "Name", type: "text" },
    { name: "language", placeholder: "Language", type: "text" },
    { name: "bio", placeholder: "Bio", type: "text" },
    { name: "version", placeholder: "Version", type: "number" },
  ];

  return (
    <form
      className="p-4 bg-gray-100 rounded-lg shadow-md max-w-md mx-auto space-y-4"
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      {fields.map((f) => (
        <div key={f.name as string}>
          <input
          step={"any"} // this for sot the input accept 1.234 value
            //  {...register(f.name)}
            //  {...(field.type === "number" ? register(name, { valueAsNumber: true }) : register(name))}
            {...register(
              f.name,
              getRegisterOptions(createUserSchema.shape[f.name])
            )}
            type={f.type}
            placeholder={f.placeholder}
            name={f.name}
            className="border-2 border-black text-black m-1.5"
          />
          
          {errors[f.name] && (
            <p className="text-red-500 ">{errors[f.name]?.message}</p>
          )}
        </div>
      ))}
      {children}
      <button
        type="submit"
        disabled={isSubmitting}
        className={clsx("btn btn-active", {
          "btn-error": errors,
          "btn-warning": isSubmitting,
          "btn-success": !isSubmitting,
        })}
      >
        {isSubmitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
};

export default ReusableUserForm;
