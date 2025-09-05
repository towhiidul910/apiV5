"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.usersCreateSchema = exports.userQueryParamSchemaV1 = exports.userQueryParamSchema = exports.userDeleteMutationSchema = exports.userPutMutationSchema = exports.userPatchMutationSchema = exports.userMutationOptionalSchema = exports.userQuerySchema = exports.userMutationSchema = exports.userParamsSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.userParamsSchema = zod_1.default.object({
    fakeId: zod_1.default.string().min(3, "Invalid fakeId"),
});
exports.userMutationSchema = zod_1.default.object({
    name: zod_1.default.string().min(1, "Name is required"),
    language: zod_1.default.string().min(1, "Language is required"),
    bio: zod_1.default.string().min(1, "Bio is required"),
    version: zod_1.default.coerce.number(),
});
exports.userQuerySchema = zod_1.default.object({
    fakeId: zod_1.default.string(),
    name: zod_1.default.string().min(1, "Name is required"),
    language: zod_1.default.string().min(1, "Language is required"),
    bio: zod_1.default.string().min(1, "Bio is required"),
    version: zod_1.default.coerce.number(),
});
exports.userMutationOptionalSchema = exports.userMutationSchema.partial();
exports.userPatchMutationSchema = zod_1.default.object({
    params: exports.userParamsSchema,
    body: exports.userMutationOptionalSchema,
});
exports.userPutMutationSchema = zod_1.default.object({
    params: exports.userParamsSchema,
    body: exports.userMutationSchema,
});
exports.userDeleteMutationSchema = zod_1.default.object({
    params: exports.userParamsSchema,
});
exports.userQueryParamSchema = zod_1.default.object({
    // pagination
    limit: zod_1.default.string().optional().transform(v => (v ? parseInt(v) : 10)),
    page: zod_1.default.string().optional().transform(v => (v ? parseInt(v) : 1)),
    // sorting
    sortBy: zod_1.default.enum(["name", "language", "bio", "version", "createdAt"]).optional().default(("createdAt")),
    order: zod_1.default.enum(["asc", "desc"]).optional().default("asc"),
    // Filtering
    language: zod_1.default.string().optional(),
    minVersion: zod_1.default.string().optional().transform(v => (v ? parseInt(v) : undefined)),
    // transform( v = whatever the input was, if v "")
    maxVersion: zod_1.default.string().optional().transform(v => (v ? parseInt(v) : undefined)),
    // search
    search: zod_1.default.string().optional()
});
exports.userQueryParamSchemaV1 = zod_1.default.object({
    // pagination
    limit: zod_1.default.string().optional().transform(v => (v ? parseInt(v) : 10)),
    page: zod_1.default.string().optional().transform(v => (v ? parseInt(v) : 1)),
    // sorting
    sortBy: zod_1.default.enum(["name", "username", "bio", "userId", "street", "postId", "createdAt"]).optional().default(("createdAt")),
    order: zod_1.default.enum(["asc", "desc"]).optional().default("asc"),
    // Filtering
    lag: zod_1.default.number().optional(),
    lng: zod_1.default.number().optional(),
    street: zod_1.default.string().optional(),
    username: zod_1.default.string().optional(),
    id: zod_1.default.number().optional(),
    title: zod_1.default.string().optional(),
    body: zod_1.default.string().optional(),
    isActive: zod_1.default.boolean().optional(),
    name: zod_1.default.string().optional(),
    email: zod_1.default.email().optional(),
    minVersion: zod_1.default.string().optional().transform(v => (v ? parseInt(v) : undefined)),
    // transform( v = whatever the input was, if v "")
    maxVersion: zod_1.default.string().optional().transform(v => (v ? parseInt(v) : undefined)),
    // search
    search: zod_1.default.string().optional()
});
exports.usersCreateSchema = zod_1.default.object({
    id: zod_1.default.number().optional(),
    name: zod_1.default.string().min(1, "Name is required"),
    username: zod_1.default.string().min(1, "Username is required"),
    email: zod_1.default.string().email("Invalid email address"),
    address: zod_1.default.object({
        street: zod_1.default.string().min(1, "Street is required"),
        suite: zod_1.default.string().min(1, "Suite is required"),
        city: zod_1.default.string().min(1, "City is required"),
        zipcode: zod_1.default.string().min(1, "Zipcode is required"),
        geo: zod_1.default.object({
            lat: zod_1.default.string(),
            lng: zod_1.default.string(),
        }),
    }),
    phone: zod_1.default.string().min(1, "Phone is required"),
    website: zod_1.default.string().min(1, "Website is required"),
    posts: zod_1.default.array(zod_1.default.object({
        id: zod_1.default.number().optional(),
        title: zod_1.default.string().min(1, "Title is required"),
        body: zod_1.default.string().min(1, "Body is required"),
    }))
});
// _just test
const limitSchema = zod_1.default.string()
    .transform(val => parseInt(val)) // convert string → number
    .pipe(zod_1.default.number().int().positive()); // now check it’s a positive integer
const toNumber = zod_1.default.string().transform(val => parseInt(val));
const positiveInt = zod_1.default.number().int().positive();
const limit = toNumber.pipe(positiveInt);
