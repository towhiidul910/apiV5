import { Router } from "express";

import { MNConnectControllerV1, MNConnectControllerV2, MNGetTestV1, MNGetTestV3 } from "../../../../controller/advance.zod/post/MN V3/advance.post.v3.controller";
import { MNCreateControllerV1, MNCreateControllerV2, MNCreateRoleControllerV1, MNDisconnectControllerV1, MNDisconnectControllerV2 } from "../../../../controller/advance.zod/post/MN V3/advance.post.v4.controller";

const router = Router();


router.post("/MNConnectControllerV1", MNConnectControllerV1);
router.post("/MNConnectControllerV2", MNConnectControllerV2);

router.get("/MNGetTestV1", MNGetTestV1);
router.get("/MNGetTestV3", MNGetTestV3);


// create
router.post("/MNCreateControllerV1", MNCreateControllerV1);
router.post("/MNCreateControllerV2", MNCreateControllerV2);


router.post("/MNDisconnectControllerV1", MNDisconnectControllerV1);
router.post("/MNDisconnectControllerV2", MNDisconnectControllerV2);
router.post("/MNCreateRoleControllerV1", MNCreateRoleControllerV1);













export default router;
