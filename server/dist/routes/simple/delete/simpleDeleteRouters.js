"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const simpleDeleteController_1 = require("../../../controller/simple/delete/simpleDeleteController");
const router = express_1.default.Router();
router.delete("/simple/:fakeId", simpleDeleteController_1.deleteUserController);
exports.default = router;
