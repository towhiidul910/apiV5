import express from "express";

import { createUserSchema } from "../../../lib/zodSchema/zodSchema";
import { validate } from "../../../middlewares/validate.with.zod";
import { createUser } from "../../../controller/advance.zod/post/zod.post.3.controller";

const router = express.Router();

router.post("/simple/zod4", validate(createUserSchema), createUser);

export default router;
