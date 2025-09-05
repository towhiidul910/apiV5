"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
// import "./types/express";
// import "./corn/corn"
// ROUTE IMPORT
const simpleGetRoutes_1 = __importDefault(require("./routes/simple/get/simpleGetRoutes"));
const simplePostRouter_1 = __importDefault(require("./routes/simple/post/simplePostRouter"));
const simpleDeleteRouters_1 = __importDefault(require("./routes/simple/delete/simpleDeleteRouters"));
const simplePutRoutes_1 = __importDefault(require("./routes/simple/put/simplePutRoutes"));
const zod_post_routes_1 = __importDefault(require("./routes/advance.zod/post/zod.post.routes"));
const zod_post_3_routes_1 = __importDefault(require("./routes/advance.zod/post/zod.post.3.routes"));
const zod_post_4_routes_1 = __importDefault(require("./routes/advance.zod/post/zod.post.4.routes"));
const zod_post_5_routes_1 = __importDefault(require("./routes/advance.zod/post/zod.post.5.routes"));
// import advancePatchWithZodV501 from "./routes/advance.zod/patch/zod.patch.5.01.routes"
const simple_patch_V1_route_1 = __importDefault(require("./routes/simple/patch/simple.patch.V1.route"));
const advance_get_route_1 = __importDefault(require("./routes/advance.zod/get/advance.get.route"));
const advance_get_route_2 = __importDefault(require("./routes/advance.zod/get/advance.get.route"));
const advance_get_v1_route_1 = __importDefault(require("./routes/advance.zod/get.v2/advance.get.v1.route"));
const advance_post_v2_route_1 = __importDefault(require("./routes/advance.zod/post/v2/advance.post.v2.route"));
const advance_post_v3_route_1 = __importDefault(require("./routes/advance.zod/post/MN V3/advance.post.v3.route"));
const advance_post_v4_route_1 = __importDefault(require("./routes/advance.zod/post/MN V3/advance.post.v4.route"));
const advance_post_v6_route_1 = __importDefault(require("./routes/advance.zod/post/MN V3/advance.post.v6.route"));
const advance_post_v7_route_1 = __importDefault(require("./routes/advance.zod/post/NM V4/advance.post.v7.route"));
// CONFIGURATIONS
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, helmet_1.default)());
app.use(helmet_1.default.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(body_parser_1.default.json());
app.use(body_parser_1.default.urlencoded({ extended: false }));
app.use((0, cors_1.default)());
// app.use(morgan("dev"));
// app.use(morgan("combined"));
app.use((0, morgan_1.default)("dev"));
// ROUTES
app.get("/", (req, res) => {
    res.send("This is home route");
});
app.use("/users", simpleGetRoutes_1.default);
app.use("/users", simplePostRouter_1.default);
app.use("/users", simpleDeleteRouters_1.default);
app.use("/users", simplePutRoutes_1.default);
app.use("/users", zod_post_routes_1.default);
app.use("/users", zod_post_3_routes_1.default);
app.use("/users", zod_post_4_routes_1.default);
app.use("/users", zod_post_5_routes_1.default);
// app.use("/users", advancePatchWithZodV501);
app.use("/users", simple_patch_V1_route_1.default);
app.use("/users", advance_get_route_1.default);
app.use("/users", advance_get_route_2.default);
app.use("/usersV2", advance_get_v1_route_1.default);
app.use("/usersV2", advance_post_v2_route_1.default);
app.use("/usersV2", advance_post_v3_route_1.default);
app.use("/usersV2", advance_post_v4_route_1.default);
app.use("/usersV2", advance_post_v6_route_1.default);
app.use("/usersV2", advance_post_v7_route_1.default);
// SERVER
const port = Number(process.env.PORT) || 3002;
app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on port ${port}`);
});
