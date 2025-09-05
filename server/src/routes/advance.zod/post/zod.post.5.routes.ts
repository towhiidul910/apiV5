import express from "express";

import { createUser } from "../../../controller/advance.zod/post/zod.post.5.controller";
import { validate } from "../../../middlewares/validate.with.zod";
import { createUserSchema } from "../../../lib/zodSchema/zodSchema";

const router = express.Router();

router.post("/simple/zod5", validate(createUserSchema), createUser);

export default router;
