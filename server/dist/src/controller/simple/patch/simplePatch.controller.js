"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simplePatchControllerV1 = void 0;
const prisma_1 = require("../../../../prisma/prisma");
// import { handleError } from "../../../utils/handleError";
const simplePatchControllerV1 = async (req, res) => {
    try {
        const { fakeId } = req.params;
        const data = req.body;
        const updateUser = await prisma_1.prisma.user.update({
            where: { fakeId },
            data,
        });
    }
    catch (error) {
        console.error(error);
        res
            .status(500)
            .json({ message: "Failed to update user", error: error.message });
    }
};
exports.simplePatchControllerV1 = simplePatchControllerV1;
