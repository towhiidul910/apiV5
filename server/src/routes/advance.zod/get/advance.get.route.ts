import { Router } from "express";
import { advanceSearchController } from "../../../controller/advance.zod/get/advance.get.controller";
import { getAdvancesV2 } from "../../../controller/advance.zod/get/advance.get.v2.controller";
// import { advanceGetV3Controller } from "../../../controller/advance.zod/get/advance.get.v3.controller";

const router = Router();

router.get("/advance/get", advanceSearchController)
router.get("/advance/get/v2", getAdvancesV2)
// router.get("/advance/get/v3", advanceGetV3Controller)



export default router;
