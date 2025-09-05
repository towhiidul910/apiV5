import { Request, Response } from "express";
import { handleError } from "../../../utils/handleError";
import { prisma } from "../../../../prisma/prisma";

export async function createUser(req: Request, res: Response) {
    try {
        const user = await prisma.user.create({
            data: req.body
        })

        res.status(201).json(user)
    } catch (err) {
        handleError(res, err)
    }
}