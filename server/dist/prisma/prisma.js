"use strict";
// possibally for advance 4th 
// import { PrismaClient } from "@prisma/client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
// export const prisma = new PrismaClient()
// We only want ONE instance of PrismaClient for the entire app.
// This avoids "too many connections" during development (or production).
const client_1 = require("@prisma/client");
const globalForPrisma = globalThis;
exports.prisma = globalForPrisma.prisma ??
    new client_1.PrismaClient({
        log: ["query", "error", "warn"], // Optional: logs for debugging
    });
// In development, attach to global object so it's reused
if (process.env.NODE_ENV !== "production")
    globalForPrisma.prisma = exports.prisma;
