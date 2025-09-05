import { Router } from "express";
import { connectGroupsToUserControllerV3, connectRoleToUserControllerV1, connectUsersToGroupsControllerV4, connectUsersToGroupsControllerV6, connectUserToRoleControllerV2, disconnectRoleFromUserV8, disconnectUserFromRoleV9, disconnectUsersFromGroupsControllerV11, disconnectUsersFromGroupsControllerV13, disconnectUsersFromRoleControllerV10, replaceGroupForUserControllerV16, replaceGroupForUserWithUpsertControllerV17, replaceRoleForUserControllerV14, replaceRoleForUserControllerV15,  } from "../../../../controller/advance.zod/post/MN V3/advance.post.v5.controller";

const router = Router()

router.post("/connectRoleToUserControllerV1", connectRoleToUserControllerV1);
router.post("/connectUserToRoleControllerV2", connectUserToRoleControllerV2);
router.post("/connectGroupsToUserControllerV3", connectGroupsToUserControllerV3);
router.post("/connectUsersToGroupsControllerV4", connectUsersToGroupsControllerV4);
router.post("/connectUsersToGroupsControllerV6", connectUsersToGroupsControllerV6);
router.patch("/disconnectRoleFromUserV8", disconnectRoleFromUserV8);
router.delete("/disconnectUserFromRoleV9", disconnectUserFromRoleV9);
router.patch("/disconnectUsersFromRoleControllerV10", disconnectUsersFromRoleControllerV10);
router.delete("/disconnectUsersFromGroupsControllerV11", disconnectUsersFromGroupsControllerV11);
router.delete("/disconnectUsersFromGroupsControllerV13", disconnectUsersFromGroupsControllerV13);
router.patch("/replaceRoleForUserControllerV14", replaceRoleForUserControllerV14);
router.patch("/replaceRoleForUserControllerV15", replaceRoleForUserControllerV15);
router.patch("/replaceGroupForUserControllerV16", replaceGroupForUserControllerV16);
router.patch("/replaceGroupForUserWithUpsertControllerV17", replaceGroupForUserWithUpsertControllerV17);















export default router