import Router from "@koa/router";

import userRoutes from "./userRoutes.js";

const router = new Router();

router.use(userRoutes.routes());
router.use(userRoutes.allowedMethods());

export default router.routes();
