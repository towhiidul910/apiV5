"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.advancePostV2Controller = void 0;
// import { prisma } from "../../../../prisma/prisma";
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const advancePostV2Controller = async (req, res) => {
    try {
        const q = req.body;
        //    const user = await prisma.users.create({
        //   data: {
        //     name: q.name,
        //     username: q.username,
        //     email: q.email,
        //     phone: q.phone,
        //     website: q.website,
        //     address: {
        //       create: {
        //         street: q.address.street,
        //         suite: q.address.suite,
        //         city: q.address.city,
        //         zipcode: q.address.zipcode,
        //         geo: {
        //           create: {
        //             lat: q.address.geo.lat,
        //             lng: q.address.geo.lng,
        //           },
        //         },
        //       },
        //     },
        //     posts: {
        //       create: q.posts.map((post: {id: number; title: string; body: string }) => ({
        //         id: post.id,
        //         title: post.title,
        //         body: post.body,
        //       })),
        //     },
        //   },
        //   // include: {
        //   //   posts: true, // return posts along with user
        //   // },
        // });
        // res.status(201).json({ user, message: "User created successfully" });
        const user = await prisma.users.findUnique({
            include: { posts: true, address: true },
            where: { id: q.Fid },
        });
        if (!user) {
            throw new Error("User not found");
        }
        const post = await prisma.post.create({
            data: {
                userId: user?.id,
                id: q.id,
                title: q.title,
                body: q.body,
            },
        });
        res.status(201).json({ post, user, message: "Post created successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.advancePostV2Controller = advancePostV2Controller;
