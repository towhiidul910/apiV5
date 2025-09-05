"use strict";
// import { NextFunction, Request, Response } from "express";
// import { prisma } from "../../../../prisma/prisma";
// import {
//   UserBodyOptionalInputType,
//   UserParamsInput,
// } from "../../../lib/zodSchema/zod.schema.for.patch.5";
// import { handleError } from "../../../utils/handleError.v5";
// import { ValidatedRequest } from "../../../types/another"; 
// // import { ValidatedRequest } from "../../../types/express";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserV501 = createUserV501;
const prisma_1 = require("../../../../prisma/prisma");
async function createUserV501(req, res, next) {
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
        next(err);
    }
}
