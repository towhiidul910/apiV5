import { PrismaClient, Prisma } from '@prisma/client';
import { createUserSchema } from '../../../lib/zodSchema/zodSchema';
import { Request, Response } from 'express';
import { ZodError } from 'zod';

const prisma = new PrismaClient();

export const createUser = async (req: Request, res: Response) => {
  try {
    const parsed = createUserSchema.parse(req.body); // or use safeParse for custom validation

    const newUser = await prisma.user.create({
      data: parsed,
    });

    return res.status(201).json(newUser);
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
      return res.status(409).json({
        error: {
          message: `The field "${err.meta?.target}" must be unique`,
        },
      });
    }

    if (err instanceof ZodError) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: err.flatten().fieldErrors,
      });
    }

    return res.status(500).json({
      error: {
        message: 'Something went wrong',
      },
    });
  }
};
