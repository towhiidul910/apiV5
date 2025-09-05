"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUserSchemaForRoute = exports.getUserSchemaForRoute = exports.updateUserSchemaForRoute = exports.createUserSchemaForRoute = exports.userQuerySchemaOptional = exports.userBodySchemaOptional = exports.userBodySchema = exports.userParamsSchema = void 0;
const zod_1 = require("zod");
// ✅ Params Schema (URL parameters)
exports.userParamsSchema = zod_1.z.object({
    fakeId: zod_1.z.string().min(5, "Invalid fakeId"), // comes from req.params
});
// ✅ Body Schema (PATCH data) //! Remember we fakeId is in speared schema "userParamsSchema"
const userSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, "Name is required"),
    language: zod_1.z.string().min(1, "Language is required"),
    bio: zod_1.z.string().min(1, "Bio is required"),
    version: zod_1.z.coerce.number(),
});
exports.userBodySchema = userSchema;
exports.userBodySchemaOptional = userSchema.partial();
// Query schemas (optional fields for filtering/searching)
exports.userQuerySchemaOptional = userSchema.partial();
// Combine schemas for any route
exports.createUserSchemaForRoute = zod_1.z.object({
    body: exports.userBodySchema,
});
exports.updateUserSchemaForRoute = zod_1.z.object({
    params: exports.userParamsSchema,
    body: exports.userBodySchemaOptional,
});
exports.getUserSchemaForRoute = zod_1.z.object({
    params: exports.userParamsSchema.optional(),
    query: exports.userQuerySchemaOptional.optional(),
});
exports.deleteUserSchemaForRoute = zod_1.z.object({
    params: exports.userParamsSchema,
});
