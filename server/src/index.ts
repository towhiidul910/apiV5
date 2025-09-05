import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
// import "./types/express";
// import "./corn/corn"
// ROUTE IMPORT
import simpleGetRouter from "./routes/simple/get/simpleGetRoutes";
import simplePostRouter from "./routes/simple/post/simplePostRouter";
import simpleDeleteRouter from "./routes/simple/delete/simpleDeleteRouters";
import simplePutRouter from "./routes/simple/put/simplePutRoutes";
import simplePostRouterWithZod from "./routes/advance.zod/post/zod.post.routes";
import simplePostRouterWithZod3 from "./routes/advance.zod/post/zod.post.3.routes";
import simplePostRouterWithZod4 from "./routes/advance.zod/post/zod.post.4.routes";
import simplePostRouterWithZod5 from "./routes/advance.zod/post/zod.post.5.routes";
// import advancePatchWithZodV501 from "./routes/advance.zod/patch/zod.patch.5.01.routes"
import simplePatchRouterV1 from "./routes/simple/patch/simple.patch.V1.route";
import advanceGetRouter from "./routes/advance.zod/get/advance.get.route"
import advanceGetRouterV2 from "./routes/advance.zod/get/advance.get.route"
import advanceGetV1Router from "./routes/advance.zod/get.v2/advance.get.v1.route"
import advancePostV2Router from "./routes/advance.zod/post/v2/advance.post.v2.route"
import MNConnectRouter from "./routes/advance.zod/post/MN V3/advance.post.v3.route"
import MNV5Router from "./routes/advance.zod/post/MN V3/advance.post.v4.route"
import MNV6Router from "./routes/advance.zod/post/MN V3/advance.post.v6.route"
import MNV7Router from "./routes/advance.zod/post/NM V4/advance.post.v7.route"




// CONFIGURATIONS
dotenv.config();
const app = express();
app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cors());

// app.use(morgan("dev"));
// app.use(morgan("combined"));
app.use(morgan("dev"));

// ROUTES
app.get("/", (req, res) => {
  res.send("This is home route");
});

app.use("/users", simpleGetRouter);
app.use("/users", simplePostRouter);
app.use("/users", simpleDeleteRouter);
app.use("/users", simplePutRouter);
app.use("/users", simplePostRouterWithZod);
app.use("/users", simplePostRouterWithZod3);
app.use("/users", simplePostRouterWithZod4);
app.use("/users", simplePostRouterWithZod5);
// app.use("/users", advancePatchWithZodV501);
app.use("/users", simplePatchRouterV1);
app.use("/users", advanceGetRouter);
app.use("/users", advanceGetRouterV2);
app.use("/usersV2", advanceGetV1Router);
app.use("/usersV2", advancePostV2Router);
app.use("/usersV2", MNConnectRouter);
app.use("/usersV2", MNV5Router);
app.use("/usersV2", MNV6Router);
app.use("/usersV2", MNV7Router);










// SERVER

const port = Number(process.env.PORT) || 3002;

app.listen(port, "0.0.0.0", () => {
  console.log(`Server is running on port ${port}`);
});
