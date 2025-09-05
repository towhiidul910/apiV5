// delete & relation
// company get userId: null , because it is optional in the schema
import { Request, Response } from "express";
import { prisma } from "../../../../../prisma/prisma";

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;

    const deleteUser = await prisma.users.delete({
      where: { id: userId },
    });
    const user = await prisma.users.findMany({
      //   where: { id: userId },
      include: {
        posts: {
          include: { comments: true },
        },
      },
    });
    res
      .status(200)
      .json({ message: "User deleted successfully", user, deleteUser });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// it delete the user and also the the company which is related to the user even if the userId is optional in the company schema
export const deleteUserV2 = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.body.userId);
    await prisma.company.deleteMany({
      where: {
        userId,
      },
    });
    const deleteUser = await prisma.users.delete({
      where: { id: userId },
    });
    const user = await prisma.users.findMany({
      //   where: { id: userId },
      include: {
        posts: {
          include: { comments: true },
        },
      },
    });
    res
      .status(200)
      .json({ message: "User deleted successfully", user, deleteUser });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// delete the user that contain particular text in there specified field
export const deleteUserV3 = async (req: Request, res: Response) => {
  try {
    const { text } = req.body;

    await prisma.users.deleteMany({
      where: {
        email: { contains: text },
      },
    });

    const users = await prisma.users.findMany();
    res.status(200).json({ message: "Users deleted successfully", users });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// delete the isActive field from the user schema and set it to false instead of deleting the user

export const deleteUserV4 = async (req: Request, res: Response) => {
  try {
    const { isActive } = req.body;
    await prisma.users.deleteMany({
      where: {
        isActive: {
          equals: isActive as boolean,
        },
      },
    });
    const users = await prisma.users.findMany();
    res.status(200).json({ message: "Users deleted successfully", users });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// delete after 30 days of inactivity
export const deleteUserV5 = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;
    await prisma.users.update({
      where: { id: userId },
      data: { deleted: true, deleteAt: new Date() }, // tell that user is deleted true and set the deleteAt to current date
    });

    await prisma.users.deleteMany({
      where: {
        deleted: true,
        deleteAt: {
          lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days before current date
        },
      },
    });

    // delete the deleted: true user after 30 seconds for testing purpose
    // await prisma.users.deleteMany({
    //   where: {
    //     deleted: true,
    //     deleteAt: {
    //       lt: new Date(Date.now() - 30 * 1000), // 30 days before current date
    //     },
    //   },
    // });
    const users = await prisma.users.findMany();

    res.status(200).json({ message: "Users deleted successfully", users });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// delete after 30 days of inactivity
export const deleteUserV6 = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;
    if (!Array.isArray(userId) || userId.length === 0) {
      return res.status(400).json({ message: "userId must be a non-empty array" });
    }

    await prisma.users.updateMany({
      where: { id: {in: userId} },
      data: { deleted: true, deleteAt: new Date() }, // tell that user is deleted true and set the deleteAt to current date
    });
    const users = await prisma.users.findMany({
      where: {
        deleted: false
      }
    });

    res.status(200).json({ message: "Users deleted successfully", users });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};


export const restoreUsers = async (req: Request, res: Response) => {
  try {
    const {userId} = req.body
  if (!Array.isArray(userId) || userId.length === 0) {
      return res.status(400).json({ message: "userId must be a non-empty array" });
    }

    await prisma.users.updateMany({
      where: {id: {in: userId}},
      data: {
        deleted: false,
        deleteAt: null,
      }
    })

    const users = await prisma.users.findMany({
      where: {
        deleted: false
      }
    })


    res.status(200).json({ message: "Users dont deleted successfully", users });
    
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }

}



    // delete if the deleteAt is less then "new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)" this , it suppose to be in the Cron job https://chatgpt.com/s/t_68b3c4fa9c0c81918b2bcf98274eb66c
    // await prisma.users.deleteMany({
    //   where: {
    //     deleted: true,
    //     deleteAt: {
    //       lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days before current date
    //     },
    //   },
    // });

    // delete the deleted: true user after 30 seconds for testing purpose, this suppose to be in Cron job
    // await prisma.users.deleteMany({
    //   where: {
    //     deleted: true,
    //     deleteAt: {
    //       lt: new Date(Date.now() - 30 * 1000), // 30 s before current date
    //     },
    //   },
    // });
