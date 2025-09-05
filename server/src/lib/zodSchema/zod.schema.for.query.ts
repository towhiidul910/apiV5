import z from "zod";
import { id } from "zod/v4/locales/index.cjs";

export const userParamsSchema = z.object({
  fakeId: z.string().min(3, "Invalid fakeId"),
});

export const userMutationSchema = z.object({
  name: z.string().min(1, "Name is required"),
  language: z.string().min(1, "Language is required"),
  bio: z.string().min(1, "Bio is required"),
  version: z.coerce.number(),
});

export const userQuerySchema = z.object({
  fakeId: z.string(),
  name: z.string().min(1, "Name is required"),
  language: z.string().min(1, "Language is required"),
  bio: z.string().min(1, "Bio is required"),
  version: z.coerce.number(),
});

export const userMutationOptionalSchema = userMutationSchema.partial();

export const userPatchMutationSchema = z.object({
  params: userParamsSchema,
  body: userMutationOptionalSchema,
});

export const userPutMutationSchema = z.object({
  params: userParamsSchema,
  body: userMutationSchema,
});

export const userDeleteMutationSchema = z.object({
  params: userParamsSchema,
});

export const userQueryParamSchema = z.object({
  // pagination
  limit: z.string().optional().transform(v => (v ? parseInt(v): 10)),
  page: z.string().optional().transform(v => (v ? parseInt(v): 1)),


  // sorting
  sortBy: z.enum(["name", "language", "bio", "version", "createdAt"]).optional().default(("createdAt")),
  order: z.enum(["asc", "desc"]).optional().default("asc"),

  // Filtering
  language: z.string().optional(),
  minVersion: z.string().optional().transform(v => (v ? parseInt(v): undefined)),
  // transform( v = whatever the input was, if v "")
  maxVersion: z.string().optional().transform(v => (v ? parseInt(v): undefined)),

  // search
  search: z.string().optional()


});

export const userQueryParamSchemaV1 = z.object({
  // pagination
  limit: z.string().optional().transform(v => (v ? parseInt(v): 10)),
  page: z.string().optional().transform(v => (v ? parseInt(v): 1)),


  // sorting
  sortBy: z.enum(["name", "username", "bio", "userId", "street", "postId", "createdAt"]).optional().default(("createdAt")),
  order: z.enum(["asc", "desc"]).optional().default("asc"),

  // Filtering
  lag: z.number().optional(),
  lng: z.number().optional(),
  street: z.string().optional(),
  username: z.string().optional(),
  id: z.number().optional(),
  title: z.string().optional(),
  body: z.string().optional(),
  isActive: z.boolean().optional(),
  name: z.string().optional(),
  email: z.email().optional(),
  minVersion: z.string().optional().transform(v => (v ? parseInt(v): undefined)),
  // transform( v = whatever the input was, if v "")
  maxVersion: z.string().optional().transform(v => (v ? parseInt(v): undefined)),

  // search
  search: z.string().optional()


});

export const usersCreateSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, "Name is required"),
  username: z.string().min(1, "Username is required"),
  email: z.string().email("Invalid email address"),
  address: z.object({
    street: z.string().min(1, "Street is required"),
    suite: z.string().min(1, "Suite is required"),
    city: z.string().min(1, "City is required"),
    zipcode: z.string().min(1, "Zipcode is required"),
    geo: z.object({
      lat: z.string(),
      lng: z.string(),
    }),
  }),
  phone: z.string().min(1, "Phone is required"),
  website: z.string().min(1, "Website is required"),
  posts: z.array(z.object({
    id: z.number().optional(),
    title: z.string().min(1, "Title is required"),
    body: z.string().min(1, "Body is required"),
  }))
});

export type userParamsType = z.infer<typeof userParamsSchema>;

export type userMutationType = z.infer<typeof userMutationSchema>;

export type userQueryType = z.infer<typeof userQuerySchema>;

export type userMutationOptionalType = z.infer<
  typeof userMutationOptionalSchema
>;

export type userPatchMutationType = z.infer<typeof userPatchMutationSchema>;

export type userPutMutationType = z.infer<typeof userPutMutationSchema>;

export type userDeleteMutationType = z.infer<typeof userDeleteMutationSchema>;



// _just test
const limitSchema = z.string()
  .transform(val => parseInt(val))   // convert string → number
  .pipe(z.number().int().positive()); // now check it’s a positive integer
const toNumber = z.string().transform(val => parseInt(val));
const positiveInt = z.number().int().positive();

const limit = toNumber.pipe(positiveInt);