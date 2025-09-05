import { z } from "zod";
export declare const simpleUserSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
}, z.core.$strip>;
export type SimpleUserType = z.infer<typeof simpleUserSchema>;
