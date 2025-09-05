// we are gonna play with create here

import { Request, Response } from "express";
import { prisma } from "../../../../../prisma/prisma";
import { create } from "domain";

// create user with and connect role in one go

export const MNCreateControllerV1 = async (req: Request, res: Response) => {
  try {
    const { name, username, email, role } = req.body;

    const createUser = await prisma.users.create({
      data: {
        name: name,
        username: username,
        email: email,
        roles: {
          connect: [...role.map((r: number) => ({ id: r }))],
        },
      },
      include: {
        roles: true,
      },
    });

    res.status(200).json({ message: "success", createUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

export const MNDisconnectControllerV1 = async (req: Request, res: Response) => {
  try {
    const { userId, roleId } = req.body;

    const disconnectRole = await prisma.users.update({
      where: {
        id: userId,
      },
      data: {
        roles: {
          disconnect: roleId.map((id: number) => ({ id })),
        },
      },
      include: {
        roles: true,
      },
    });

    res.status(200).json({ message: "success", disconnectRole });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

export const MNDisconnectControllerV2 = async (req: Request, res: Response) => {
  try {
    const { userId, roleId } = req.body;

    const disconnectRole = await prisma.users.update({
      where: {
        id: userId,
      },
      data: {
        roles: {
          disconnect: { id: roleId },
        },
      },
      include: {
        roles: true,
      },
    });

    res.status(200).json({ message: "success", disconnectRole });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

export const MNCreateRoleControllerV1 = async (req: Request, res: Response) => {
  try {
    const { role } = req.body;

    const createRole = await prisma.role.create({
      data: {
        role: role,
      },
    });

    res.status(200).json({ message: "success", createRole });
  } catch (error) {}
};

// connect or create

export const MNCreateControllerV2 = async (req: Request, res: Response) => {
  try {
    const { name, username, roles, email } = req.body;

    const createUser = await prisma.users.create({
      data: {
        name,
        username,
        email,
        roles: {
          connectOrCreate: roles.map((role: { id?: number; role: string }) => ({
            where: { role: role.role }, // why is 0 if the body dont have id
            create: { role: role.role },
          })),
        },
      },
      include: {
        roles: true,
      },
    });
    res.status(200).json({ message: "success", createUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
