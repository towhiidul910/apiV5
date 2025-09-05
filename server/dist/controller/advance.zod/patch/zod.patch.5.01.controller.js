"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
const prisma_1 = require("../../../../prisma/prisma");
const handleError_v5_1 = require("../../../utils/handleError.v5");
async function createUser(req, res, next) {
    try {
        const { fakeId } = req.validated.params;
        const data = req.validated.body;
        const user = await prisma_1.prisma.user.update({
            where: { fakeId },
            data,
        });
        res.status(200).json(user);
    }
    catch (err) {
        (0, handleError_v5_1.handleError)(err, req, res, next);
    }
}
