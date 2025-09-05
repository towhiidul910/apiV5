"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = void 0;
const client_1 = require("@prisma/client");
const zodSchema_1 = require("../../../lib/zodSchema/zodSchema");
const zod_1 = require("zod");
const prisma = new client_1.PrismaClient();
const createUser = async (req, res) => {
    try {
        const parsed = zodSchema_1.createUserSchema.parse(req.body); // or use safeParse for custom validation
        const newUser = await prisma.user.create({
            data: parsed,
        });
        return res.status(201).json(newUser);
    }
    catch (err) {
        if (err instanceof client_1.Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
            return res.status(409).json({
                error: {
                    message: `The field "${err.meta?.target}" must be unique`,
                },
            });
        }
        if (err instanceof zod_1.ZodError) {
            return res.status(400).json({
                message: 'Validation failed',
                errors: err.flatten().fieldErrors,
            });
        }
        return res.status(500).json({
            error: {
                message: 'Something went wrong',
            },
        });
    }
};
exports.createUser = createUser;
