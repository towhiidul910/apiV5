
import { Request, Response } from "express";
import { prisma } from "../../../../../prisma/prisma";



// connect post from user (from user side)  (User side → connect post)
export const advancePostV4Controller = async (req: Request, res: Response) => {
  try {
    const { userId, postId } = req.body;

    // 1️⃣ Check if the user exists
    const user = await prisma.users.findUnique({
      where: { id: userId },
    });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 2️⃣ Check if the post exists
    const post = await prisma.post.findUnique({
      where: { id: postId },
    });
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // 3️⃣ Connect the post to the user
    const updatedUser = await prisma.users.update({
      where: { id: userId },
      data: {
        posts: {
          connect: { id: postId }, // THIS IS THE KEY: connect
          
        },
      },
      include: { posts: true }, // return updated posts
    });

    res.status(200).json({
      message: "Post connected to user successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

// connect post from user (from post side)  (Post side → connect user)

export const advancePostV4Controller2 = async (req: Request, res: Response) => {
  try {
    const { userId, postId } = req.body;

    // 1️⃣ Check if the user exists
    const user = await prisma.users.findUnique({
      where: { id: userId },
      include: { posts: true }
    });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 2️⃣ Check if the post exists
    const post = await prisma.post.findUnique({
      where: { id: postId },
    });
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // 3️⃣ Connect the post to the user
    const updatedPost = await prisma.post.update({
      where: { id: postId },
      data: {
        user: {
          connect: { id: userId }, // THIS IS THE KEY: connect
          
        },
      },
      include: { comments: true }, // return updated posts
    });

    res.status(200).json({
      message: "Post connected to user successfully",
      post: updatedPost,
      user: user
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

export const ConnectComment = async (req: Request, res: Response) => {
    try {
        const { postId, commentsId} = req.body;

        const user = await prisma.users.findMany({
          where: {
            posts: {
              some: {
                id: postId
              }
            }
          },
          include: {
            posts: {
              include: {
                comments: true
              }
            }
          }
        })
        
        
        const updateComment = await prisma.post.update({
            where: {id: postId},
            data: {
                comments: {
                    connect: {id: commentsId}
                }
            },
            include: {comments: true}
        })

        res.status(200).json({message: "Comment connected to post successfully", user, updateComment})
    } catch (error) {
        console.error(error);
        res.status(500).json({message: "Internal server error", error})
    }
}

// connect post from user (from user side)



// disconnect post from user (from user side)

export const disconnectPost = async (req: Request, res: Response) => {
  try {
    const {userId, postId} = req.body;

    const user = await prisma.users.findMany({
      where: {
        posts: {
          some: {
            id: postId
          }
        }
      }
    })

    const updateUser = await prisma.users.update({
      where: {id: userId},
      data: {
        posts: {
          disconnect: {id: postId} // i know i cannot do that either because of relation field is mandatory
        }
      }
    })

    res.status(200).json({message: "Post disconnected from user successfully", user, updateUser}) 
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Internal server error", error})
  }
}


// disconnect post from user (from post side)
export const disconnectPost2 = async (req: Request, res: Response) => {
  try {
    const {userId, postId} = req.body;

    const user = await prisma.users.findMany({
      where: {
        posts: {
          some: {
            id: postId
          }
        }
      }
    })

   const updatePost = await prisma.post.update({
  where: { id: postId },   // now targeting the post
  data: {
    user: {
      // disconnect: true    // and just removing its user relation // we cannot do that because of relation field is mandatory
    }
  }
})


    res.status(200).json({message: "Post disconnected from user successfully", user, updatePost}) 
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Internal server error", error})
  }
}