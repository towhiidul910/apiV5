"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const advance_post_v3_controller_1 = require("../../../../controller/advance.zod/post/MN V3/advance.post.v3.controller");
const advance_post_v4_controller_1 = require("../../../../controller/advance.zod/post/MN V3/advance.post.v4.controller");
const router = (0, express_1.Router)();
router.post("/MNConnectControllerV1", advance_post_v3_controller_1.MNConnectControllerV1);
router.post("/MNConnectControllerV2", advance_post_v3_controller_1.MNConnectControllerV2);
router.get("/MNGetTestV1", advance_post_v3_controller_1.MNGetTestV1);
router.get("/MNGetTestV3", advance_post_v3_controller_1.MNGetTestV3);
// create
router.post("/MNCreateControllerV1", advance_post_v4_controller_1.MNCreateControllerV1);
router.post("/MNCreateControllerV2", advance_post_v4_controller_1.MNCreateControllerV2);
router.post("/MNDisconnectControllerV1", advance_post_v4_controller_1.MNDisconnectControllerV1);
router.post("/MNDisconnectControllerV2", advance_post_v4_controller_1.MNDisconnectControllerV2);
router.post("/MNCreateRoleControllerV1", advance_post_v4_controller_1.MNCreateRoleControllerV1);
exports.default = router;
