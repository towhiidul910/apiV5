// server/routes/user.ts
import express from "express";
import { createUser } from "../../../controller/advance.zod/post/zod.post.controller";


const router = express.Router();

router.post("/simple/zod", createUser);

export default router;
