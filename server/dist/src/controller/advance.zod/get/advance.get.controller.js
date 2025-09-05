"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.advanceSearchController = void 0;
const zod_schema_for_query_1 = require("../../../lib/zodSchema/zod.schema.for.query");
const prisma_1 = require("../../../../prisma/prisma");
const advanceSearchController = async (req, res) => {
    try {
        // Validate & transform query
        const q = zod_schema_for_query_1.userQueryParamSchema.parse(req.query);
        // Use the parsed query parameters
        const users = await prisma_1.prisma.user.findMany({
            take: q.limit,
            skip: (q.page - 1) * q.limit,
            orderBy: { [q.sortBy]: q.order },
            where: {
                ...(q.language ? { language: q.language } : {}),
                ...(q.minVersion ? { version: { gte: q.minVersion } } : {}), // version => q.minVersion
                ...(q.maxVersion ? { version: { lte: q.maxVersion } } : {}), // version =< q.maxVersion
                ...(q.search
                    ? { name: { contains: q.search, mode: "insensitive" } } // q.search by name
                    : {}),
            },
        });
        res.json(users);
        console.log(users);
    }
    catch (err) {
        res.status(400).json({ error: "Invalid query params", details: err });
    }
};
exports.advanceSearchController = advanceSearchController;
