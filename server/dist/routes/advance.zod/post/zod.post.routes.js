"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// server/routes/user.ts
const express_1 = __importDefault(require("express"));
const zod_post_controller_1 = require("../../../controller/advance.zod/post/zod.post.controller");
const router = express_1.default.Router();
router.post("/simple/zod", zod_post_controller_1.createUser);
exports.default = router;
