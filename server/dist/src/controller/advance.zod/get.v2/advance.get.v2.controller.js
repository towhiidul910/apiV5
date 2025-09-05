"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.advancePostV2Controller = void 0;
const prisma_1 = require("../../../../prisma/prisma");
const advancePostV2Controller = async (req, res) => {
    try {
        const q = req.body;
        const user = await prisma_1.prisma.users.create({
            data: {
                // id: q.id,
                name: q.name,
                username: q.username,
                email: q.email,
                phone: q.phone,
                website: q.website,
                address: {
                    create: {
                        street: q.address.street,
                        suite: q.address.suite,
                        city: q.address.city,
                        zipcode: q.address.zipcode,
                        geo: {
                            create: {
                                lat: q.address.geo.lat,
                                lng: q.address.geo.lng,
                            },
                        },
                    },
                },
                posts: {
                    create: q.posts
                }
            },
        });
        res.status(201).json({ user, message: "User created successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error", error });
    }
};
exports.advancePostV2Controller = advancePostV2Controller;
