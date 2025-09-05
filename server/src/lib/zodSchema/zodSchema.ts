import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  language: z.string().min(1, 'Language is required'),
  fakeId: z.string().min(1, 'fakeId is required'),
  bio: z.string().min(1, 'Bio is required'),
  version: z.number(), // Must be float, not string
});

// 👇 Optional: infer the TypeScript type for TS safety
export type CreateUserInput = z.infer<typeof createUserSchema>;


// new update schema for PATCH

export const updateUserSchema = createUserSchema
.partial() // make all original fields optional
.extend({
  d: z.string().cuid('Invalid user ID'),  // required for finding the user
})


export type UpdateUserInput = z.infer<typeof updateUserSchema>; 