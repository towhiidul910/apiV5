import express from "express";

import { deleteUserController } from "../../../controller/simple/delete/simpleDeleteController";
const router = express.Router();

router.delete("/simple/:fakeId", deleteUserController);

export default router;
