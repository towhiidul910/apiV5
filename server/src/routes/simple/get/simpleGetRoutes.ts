import express from "express"
import { getUser } from "../../../controller/simple/get/simpleGetController"

const router = express.Router();

router.get("/simple", getUser);

export default router;