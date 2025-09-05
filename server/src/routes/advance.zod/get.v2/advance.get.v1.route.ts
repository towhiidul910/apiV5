import { Router } from "express";
import { advanceGetV1Controller } from "../../../controller/advance.zod/get.v2/advance.get.v1.controller";
import { advanceGetV3Controller } from "../../../controller/advance.zod/get/advance.get.v3.controller";
// import { advancePostV2Controller } from "../../../controller/advance.zod/post/v2/advance.post.v2.controller";

const router = Router();

router.get("/advance-get-v1", advanceGetV1Controller);
router.get("/advance-get-v3", advanceGetV3Controller);

export default router;
