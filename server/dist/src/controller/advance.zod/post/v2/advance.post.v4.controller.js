"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.disconnectPost2 = exports.disconnectPost = exports.ConnectComment = exports.advancePostV4Controller2 = exports.advancePostV4Controller = void 0;
const prisma_1 = require("../../../../../prisma/prisma");
// connect post from user (from user side)  (User side → connect post)
const advancePostV4Controller = async (req, res) => {
    try {
        const { userId, postId } = req.body;
        // 1️⃣ Check if the user exists
        const user = await prisma_1.prisma.users.findUnique({
            where: { id: userId },
        });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        // 2️⃣ Check if the post exists
        const post = await prisma_1.prisma.post.findUnique({
            where: { id: postId },
        });
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        // 3️⃣ Connect the post to the user
        const updatedUser = await prisma_1.prisma.users.update({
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
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.advancePostV4Controller = advancePostV4Controller;
// connect post from user (from post side)  (Post side → connect user)
const advancePostV4Controller2 = async (req, res) => {
    try {
        const { userId, postId } = req.body;
        // 1️⃣ Check if the user exists
        const user = await prisma_1.prisma.users.findUnique({
            where: { id: userId },
            include: { posts: true }
        });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        // 2️⃣ Check if the post exists
        const post = await prisma_1.prisma.post.findUnique({
            where: { id: postId },
        });
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        // 3️⃣ Connect the post to the user
        const updatedPost = await prisma_1.prisma.post.update({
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
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.advancePostV4Controller2 = advancePostV4Controller2;
const ConnectComment = async (req, res) => {
    try {
        const { postId, commentsId } = req.body;
        const user = await prisma_1.prisma.users.findMany({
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
        });
        const updateComment = await prisma_1.prisma.post.update({
            where: { id: postId },
            data: {
                comments: {
                    connect: { id: commentsId }
                }
            },
            include: { comments: true }
        });
        res.status(200).json({ message: "Comment connected to post successfully", user, updateComment });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.ConnectComment = ConnectComment;
// connect post from user (from user side)
// disconnect post from user (from user side)
const disconnectPost = async (req, res) => {
    try {
        const { userId, postId } = req.body;
        const user = await prisma_1.prisma.users.findMany({
            where: {
                posts: {
                    some: {
                        id: postId
                    }
                }
            }
        });
        const updateUser = await prisma_1.prisma.users.update({
            where: { id: userId },
            data: {
                posts: {
                    disconnect: { id: postId } // i know i cannot do that either because of relation field is mandatory
                }
            }
        });
        res.status(200).json({ message: "Post disconnected from user successfully", user, updateUser });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.disconnectPost = disconnectPost;
// disconnect post from user (from post side)
const disconnectPost2 = async (req, res) => {
    try {
        const { userId, postId } = req.body;
        const user = await prisma_1.prisma.users.findMany({
            where: {
                posts: {
                    some: {
                        id: postId
                    }
                }
            }
        });
        const updatePost = await prisma_1.prisma.post.update({
            where: { id: postId }, // now targeting the post
            data: {
                user: {
                // disconnect: true    // and just removing its user relation // we cannot do that because of relation field is mandatory
                }
            }
        });
        res.status(200).json({ message: "Post disconnected from user successfully", user, updatePost });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.disconnectPost2 = disconnectPost2;
