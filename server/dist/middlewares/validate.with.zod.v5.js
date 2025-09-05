"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const zod_1 = require("zod");
const validate = (schema) => (req, res, next) => {
    try {
        // Prase all three at once
        const parsed = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query,
        });
        //      Attach validated data for controller
        // (req as any).validated = parsed;
        // req.validated = parsed
        next();
    }
    catch (err) {
        if (err instanceof zod_1.ZodError) {
            // Flatten Zod errors nicely
            // const zodError = err as any;
            // const zodError = err.format();
            // const fieldErrors = zodError.format ? zodError.format() : {};
            return res.status(400).json({
                error: {
                    type: "ZodValidationError",
                    issue: err.issues,
                    formatted: err.format(),
                },
            });
        }
        // Unknown error fallback
        return res.status(500).json({
            error: {
                type: "UnknownValidationError",
                message: "Unknown validation error",
            },
        });
    }
};
exports.validate = validate;
