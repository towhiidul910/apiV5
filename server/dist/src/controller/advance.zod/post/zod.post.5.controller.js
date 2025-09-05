"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
const handleError_1 = require("../../../utils/handleError");
const prisma_1 = require("../../../../prisma/prisma");
async function createUser(req, res) {
    try {
        const user = await prisma_1.prisma.user.create({
            data: req.body
        });
        res.status(201).json(user);
    }
    catch (err) {
        (0, handleError_1.handleError)(res, err);
    }
}
