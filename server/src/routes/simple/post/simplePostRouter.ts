import express from "express";
import { createUser } from "../../../controller/simple/post/simplePostController";

const router = express.Router();

router.post("/simple", createUser)

export default router