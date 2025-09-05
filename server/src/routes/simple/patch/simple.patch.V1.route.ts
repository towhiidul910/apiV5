import { Router } from "express";
import { simplePatchControllerV1 } from "../../../controller/simple/patch/simplePatch.V1.controller";
import { simplePatchControllerV2 } from "../../../controller/simple/patch/simplePatch.V2.controller";
import { simplePatchControllerV3 } from "../../../controller/simple/patch/simplePatch.V3.TS.controller";
import { v1validate, v2validate } from "../../../middlewares/simpleMiddleware/v1.validation";
import { userBodySchemaOptional, userParamsSchema } from "../../../lib/zodSchema/zod.schema.for.patch.5";


const router = Router();

router.patch("/simple/v1/:fakeId", simplePatchControllerV1)
router.patch("/simple/v2/:fakeId", simplePatchControllerV2)
router.patch("/simple/v3/:fakeId", v2validate(userParamsSchema, "params"), v2validate(userBodySchemaOptional, "body") , simplePatchControllerV3)



export default router