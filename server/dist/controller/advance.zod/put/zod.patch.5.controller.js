"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
const handleError_1 = require("../../../utils/handleError");
const prisma_1 = require("../../../../prisma/prisma");
async function createUser(req, res) {
    // not {fakeId: UserParamsInput} because {fakeId: UserParamsInput} = {fakeId: {fakeId: string}} , but we need {fakeId: string} which is UserParamsInput, hover over it and you'll see
    try {
        // const {fakeId, ...data} = req.body;
        const { fakeId } = req.params;
        const data = req.body;
        const user = await prisma_1.prisma.user.update({
            where: { fakeId },
            data,
        });
        res.status(200).json(user);
    }
    catch (error) {
        (0, handleError_1.handleError)(res, error);
    }
}
