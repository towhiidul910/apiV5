import { Router } from "express";
import { EditGroupJointPropertiesControllerV3, EditRolePropertiesControllerV2 } from "../../../../controller/advance.zod/post/MN V3/advance.post.v6.controller";

const router = Router()


router.patch("/EditRolePropertiesControllerV2", EditRolePropertiesControllerV2)
router.post("/EditGroupJointPropertiesControllerV3", EditGroupJointPropertiesControllerV3)




export default router