import { Router } from "express";
import { advancePostV2Controller } from "../../../../controller/advance.zod/post/v2/advance.post.v2.controller";
import { advancePostV3Controller } from "../../../../controller/advance.zod/post/v2/advance.post.v3.controller";
import { advancePostV4Controller, advancePostV4Controller2, ConnectComment, disconnectPost } from "../../../../controller/advance.zod/post/v2/advance.post.v4.controller";
import { deleteUser, deleteUserV2, deleteUserV3, deleteUserV4, deleteUserV5, deleteUserV6, restoreUsers } from "../../../../controller/advance.zod/post/v2/advance.post.v5.controller";

const router = Router();


router.post("/advance-post-v2", advancePostV2Controller);
router.post("/advance-post-v3", advancePostV3Controller);
router.post("/advance-post-v3", advancePostV3Controller);
router.post("/advance-post-v4", advancePostV4Controller);
router.post("/connect-comment", ConnectComment);
router.post("/disconnect-post", disconnectPost);
router.post("/advance-post-v4-02", advancePostV4Controller2);

router.delete("/deleteUser", deleteUser)
router.get("/deleteUser", deleteUser)
router.delete("/deleteUserV2", deleteUserV2)
router.delete("/deleteUserV3", deleteUserV3)
router.delete("/deleteUserV4", deleteUserV4)
router.post("/deleteUserV5", deleteUserV5)
router.post("/deleteUserV6", deleteUserV6)
router.post("/restoreUsers", restoreUsers)








export default router;
