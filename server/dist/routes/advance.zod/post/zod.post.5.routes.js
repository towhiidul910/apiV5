"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const zod_post_5_controller_1 = require("../../../controller/advance.zod/post/zod.post.5.controller");
const validate_with_zod_1 = require("../../../../middlewares/validate.with.zod");
const zodSchema_1 = require("../../../lib/zodSchema/zodSchema");
const router = express_1.default.Router();
router.post("/simple/zod5", (0, validate_with_zod_1.validate)(zodSchema_1.createUserSchema), zod_post_5_controller_1.createUser);
exports.default = router;
