// Update metadata for multiple user-group connections in bulk.

import { Request, Response } from "express";
import { prisma } from "../../../../../prisma/prisma";
import { promise } from "zod";

export const metadataBulkUpdateControllerV1 = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId, groupIds, isModerator } = req.body;

    const editJoint = await Promise.all(
      groupIds.map((groupId: number) =>
        prisma.userGroups.upsert({
          where: {
            userId_groupId: { userId, groupId },
          },
          update: { isModerator, joinedAt: new Date() },
          create: { userId, groupId, isModerator, joinedAt: new Date() },
        })
      )
    );

    res.status(200).json({
      message: "success",
      editJoint,
    });
  } catch (err) {
    console.error({ "error 😲": err });
    res.status(500).json({ "Internal server Error 😲": err });
  }
};

//

export const metadataBulkUpdateControllerV2 = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId, groupIds, isModerator } = req.body;

    const update = await prisma.userGroups.createMany({
      data: groupIds.map((groupId: number) => ({
        joinedAt: new Date(),
        groupId,
        userId,
        isModerator,
      })),
      skipDuplicates: true, // it about the unique file ,
    });

    res.status(200).json({
      message: "success",
      update,
    });
  } catch (err) {
    console.error({ "error 😲": err });
    res.status(500).json({ "Internal server Error 😲": err });
  }
};
//Will throw an error if any row doesn’t exist (because update expects a match).

// Good for “update moderator status for specific group memberships.”
export const metadataBulkUpdateControllerV3 = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId, groupIds, isModerator } = req.body;

    const update = await Promise.all(
      groupIds.map((groupId: number) =>
        prisma.userGroups.update({
          where: {
            userId_groupId: { userId, groupId },
          },
          data: {
            joinedAt: new Date(),
            isModerator,
          },
        })
      )
    );
    const joint = await prisma.userGroups.findMany({
      where: {
        userId,
      },
    });

    res.status(200).json({
      message: "success",
      update,
      joint,
    });
  } catch (err) {
    console.error({ "error 😲": err });
    res.status(500).json({ "Internal server Error 😲": err });
  }
};

export const metadataBulkUpdateControllerV4 = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId, groupIds, isModerator } = req.body;

    const update = await prisma.userGroups.updateMany({
      where: {
        userId,
        groupId: { in: groupIds },
      },
      data: { isModerator, joinedAt: new Date() },
    });

    res.status(200).json({ update });
  } catch (err) {
    console.error({ "error 😲": err });
    res.status(500).json({ "Internal server Error 😲": err });
  }
};

// soft delete user

export const getAllNoneDeletedUserControllerV5 = async (
  req: Request,
  res: Response
) => {
  try {
    const users = await prisma.users.findMany({
      where: {
        deleted: false,
      },
      include: {
        posts: {
          include: {
            comments: true,
          },
        },
        address: {
          include: {
            geo: true,
          },
        },
        userGroups: {
          include: {
            group: true,
          },
        },
        roles: true,
      },
    });
    res.status(200).json({ users });
  } catch (err) {
    console.error({ "error 😲": err });
    res.status(500).json({ "Internal server Error 😲": err });
  }
};

// soft delete,

export const softDeleteUserControllerV6 = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.body;
    const softDeleteUser = await prisma.users.update({
      where: {
        id: userId,
      },
      data: {
        deleted: true,
      },
    });
    res.status(200).json({ softDeleteUser });
  } catch (err) {
    console.error({ "error 😲": err });
    res.status(500).json({ "Internal server Error 😲": err });
  }
};

// soft delete,

export const softDeleteWithCornUserControllerV7 = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.body;
    const softDeleteUser = await prisma.users.update({
      where: {
        id: userId,
      },
      data: {
        deleted: true,
        deleteAt: new Date(),
      },
    });

    // i added corn in corn.ts
    res.status(200).json({ softDeleteUser });
  } catch (err) {
    console.error({ "error 😲": err });
    res.status(500).json({ "Internal server Error 😲": err });
  }
};

// Add multiple users to multiple groups at once (createMany).
export const ConnectMultiUserToMultiGroupControllerV8 = async (
  req: Request,
  res: Response
) => {
  try {
    const { userIds, groupIds } = req.body;
    // Without flatMap, using map would give you a nested array: [[1,2],[2,4],[3,6]]. // and createMany cannot user in
    const createUG = await prisma.userGroups.createMany({
      data: userIds.flatMap((userId: number) =>
        groupIds.map((groupId: number) => ({ userId, groupId }))
      ),
      skipDuplicates: true,
    });

    res.status(200).json({ createUG });
  } catch (err) {
    console.error({ "error 😲": err });
    res.status(500).json({ "Internal server Error 😲": err });
  }
};

// Add multiple users to multiple groups at once (createMany).
export const ConnectMultiUserToMultiGroupControllerV9 = async (
  req: Request,
  res: Response
) => {
  try {
    const { userIds, groupIds } = req.body;
    // Without flatMap, using map would give you a nested array: [[1,2],[2,4],[3,6]]. // and createMany cannot user in
    const createUG = await prisma.userGroups.createMany({
      data: userIds.flatMap((userId: number) =>
        groupIds.map((groupId: number) => ({ userId, groupId }))
      ),
      skipDuplicates: true,
    });

    res.status(200).json({ createUG });
  } catch (err) {
    console.error({ "error 😲": err });
    res.status(500).json({ "Internal server Error 😲": err });
  }
};

// transaction

export const ReplaceUserRoleAndAddGroupConnectionControllerV10 = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId, newRole, isModerator, groupId } = req.body;
    await prisma.$transaction([
      prisma.users.update({
        where: {
          id: userId,
        },
        data: {
          roles: { set: [], connect: [{ id: newRole }] },
        },
      }),
      prisma.userGroups.create({
        data: { userId, groupId, joinedAt: new Date(), isModerator },
      }),
    ]);
  } catch (err) {
    console.error({ "error 😲": err });
    res.status(500).json({ "Internal server Error 😲": err });
  }
};

export const DeleteAUserCleanUpJoin = async (req: Request, res: Response) => {
  try {
    const {userId} = req.body

    await prisma.$transaction(async (tx) => {
      await tx.userGroups.deleteMany({
        where: {userId},
      });

      await tx.user.delete({
        where: {id: userId}
      })
    })

    
  } catch (err) {
    console.error({ "error 😲": err });
    res.status(500).json({ "Internal server Error 😲": err });
  }
} 