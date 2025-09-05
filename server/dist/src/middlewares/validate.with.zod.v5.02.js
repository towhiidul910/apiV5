"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
// generic validation middleware
const validate = (schema) => (req, res, next) => {
    try {
        const parsed = schema.parse({
            body: req.body,
            params: req.params,
            query: req.query,
        });
        res.body = parsed;
        next();
    }
    catch (err) {
        return res.status(400).json({
            error: "ValidationError",
            details: err.errors,
        });
    }
};
exports.validate = validate;
