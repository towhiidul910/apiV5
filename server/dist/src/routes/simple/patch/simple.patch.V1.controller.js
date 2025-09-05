"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const simplePatch_controller_1 = require("../../../controller/simple/patch/simplePatch.controller");
const router = (0, express_1.Router)();
router.patch("/simple/:fakeId", simplePatch_controller_1.simplePatchControllerV1);
exports.default = router;
