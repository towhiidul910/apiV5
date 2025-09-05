"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const advance_get_controller_1 = require("../../../controller/advance.zod/get/advance.get.controller");
const advance_get_v2_controller_1 = require("../../../controller/advance.zod/get/advance.get.v2.controller");
// import { advanceGetV3Controller } from "../../../controller/advance.zod/get/advance.get.v3.controller";
const router = (0, express_1.Router)();
router.get("/advance/get", advance_get_controller_1.advanceSearchController);
router.get("/advance/get/v2", advance_get_v2_controller_1.getAdvancesV2);
// router.get("/advance/get/v3", advanceGetV3Controller)
exports.default = router;
