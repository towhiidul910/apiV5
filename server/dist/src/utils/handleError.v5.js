"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleError = void 0;
const client_1 = require("@prisma/client");
const zod_1 = require("zod");
const handleError = (err, req, res, next) => {
    if (err instanceof client_1.Prisma.PrismaClientKnownRequestError) {
        //! i must give this a special treatment in the future
        if (err.code === "P2002") {
            const field = Array.isArray(err.meta?.target)
                ? err.meta?.target
                : [err.meta?.target];
            return res.status(400).json({
                error: {
                    type: "PrismaUniqueConstraintError",
                    field,
                    message: `The field "${Array.isArray(field) ? field.join(",") : field}" must be unique`,
                },
            });
        }
        if (err.code === "P2025") {
            return res.status(404).json({
                error: { type: "NotFound", message: "Record not found" },
            });
        }
    }
    if (err instanceof client_1.Prisma.PrismaClientValidationError) {
        return res.status(400).json({
            error: {
                type: "PrismaValidationError",
                message: err.message.split("\n").slice(-1)[0], // last line, cleaner
            },
        });
    }
    if (err instanceof zod_1.ZodError) {
        return res.status(400).json({
            error: {
                type: "Validation Error", //  ✅ client-friendly
                issues: err.issues,
                formatted: err.format(),
            },
        });
    }
    // for Generic Error
    if (err instanceof Error) {
        return res.status(500).json({
            error: {
                type: "GenericError",
                message: err.message,
            },
        });
    }
    return res.status(500).json({
        error: {
            type: "UnknownError",
            message: "Something went wrong",
        },
    });
};
exports.handleError = handleError;
//* err.issues
// [
//   {
//     "code": "invalid_type",
//     "expected": "string",
//     "received": "number",
//     "path": ["body","username"],
//     "message": "Expected string, received number"
//   }
// ]
//* err.format()
// {
//   "_errors": [],
//   "body": {
//     "_errors": [],
//     "username": {
//       "_errors": ["Expected string, received number"]
//     }
//   }
// }
