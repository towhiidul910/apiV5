import express from "express";
import { simplePutUserController } from "../../../controller/simple/put/simplePutController";

const router = express.Router();

router.put("/simple/:fakeId", simplePutUserController);

export default router;
