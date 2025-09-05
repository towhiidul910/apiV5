"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const advance_post_v6_controller_1 = require("../../../../controller/advance.zod/post/MN V3/advance.post.v6.controller");
const router = (0, express_1.Router)();
router.patch("/EditRolePropertiesControllerV2", advance_post_v6_controller_1.EditRolePropertiesControllerV2);
router.post("/EditGroupJointPropertiesControllerV3", advance_post_v6_controller_1.EditGroupJointPropertiesControllerV3);
exports.default = router;
