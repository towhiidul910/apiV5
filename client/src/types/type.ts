import { UserFormData } from "@/validation/userSchema";
import { CreateUserInput } from "./schema/UserForm";
import { keyof } from "zod";

export interface BackendError {
  error?: {
    field?: keyof CreateUserInput; // "fakeId" | "name" | ...
    message?: string;
  };
}

export interface ErrorResponseType {
  data?: BackendError;
  status?: number;
}




















