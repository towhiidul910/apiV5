"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.v2validate = exports.v1validate = void 0;
const zod_1 = require("zod");
const v1validate = (schema, target = "body") => (req, res, next) => {
    try {
        // req.body = schema.parse(req.body);
        const parsed = schema.parse(req[target]);
        req[target] = parsed; // override with validate type
        next();
    }
    catch (err) {
        res.status(400).json({ message: "Validation failed" });
    }
};
exports.v1validate = v1validate;
const v2validate = (schema, target = "body") => (req, res, next) => {
    try {
        const parsed = schema.parse(req[target]);
        req[target] = parsed; // override with validate type
        next();
    }
    catch (err) {
        if (err instanceof zod_1.ZodError) {
            return res.status(400).json({
                error: {
                    type: "Validation Error", //  ✅ client-friendly
                    issues: err.issues,
                    formatted: err.format(),
                },
            });
        }
        // res.status(400).json({ message: "Validation failed" });
    }
};
exports.v2validate = v2validate;
