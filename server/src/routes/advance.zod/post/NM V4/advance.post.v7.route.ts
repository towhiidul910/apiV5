import { Router } from "express";
import { ConnectMultiUserToMultiGroupControllerV8, getAllNoneDeletedUserControllerV5, metadataBulkUpdateControllerV1, metadataBulkUpdateControllerV2, metadataBulkUpdateControllerV3, metadataBulkUpdateControllerV4, softDeleteUserControllerV6, softDeleteWithCornUserControllerV7 } from "../../../../controller/advance.zod/post/NM V4/advance.post.v7.controller";

const router = Router();

router.post("/metadataBulkUpdateControllerV1", metadataBulkUpdateControllerV1);
router.post("/metadataBulkUpdateControllerV2", metadataBulkUpdateControllerV2);
router.post("/metadataBulkUpdateControllerV3", metadataBulkUpdateControllerV3);
router.post("/metadataBulkUpdateControllerV4", metadataBulkUpdateControllerV4);
router.get("/getAllNoneDeletedUserControllerV5", getAllNoneDeletedUserControllerV5);
router.delete("/softDeleteUserControllerV6", softDeleteUserControllerV6);
router.delete("/softDeleteWithCornUserControllerV7", softDeleteWithCornUserControllerV7);
router.post("/ConnectMultiUserToMultiGroupControllerV8", ConnectMultiUserToMultiGroupControllerV8);







 

export default router;
