"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
// import { validate } from "uuid";
const zod_schema_for_patch_5_1 = require("../../../lib/zodSchema/zod.schema.for.patch.5");
const validate_with_zod_v5_01_1 = require("../../../../middlewares/validate.with.zod.v5.01");
const router = (0, express_1.Router)();
router.patch("/patch/v501/:fakeId", (0, validate_with_zod_v5_01_1.validate)(zod_schema_for_patch_5_1.createUserSchemaForRoute));
exports.default = router;
