"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserSchema = exports.createUserSchema = void 0;
const zod_1 = require("zod");
exports.createUserSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Name is required'),
    language: zod_1.z.string().min(1, 'Language is required'),
    fakeId: zod_1.z.string().min(1, 'fakeId is required'),
    bio: zod_1.z.string().min(1, 'Bio is required'),
    version: zod_1.z.number(), // Must be float, not string
});
// new update schema for PATCH
exports.updateUserSchema = exports.createUserSchema
    .partial() // make all original fields optional
    .extend({
    d: zod_1.z.string().cuid('Invalid user ID'), // required for finding the user
});
