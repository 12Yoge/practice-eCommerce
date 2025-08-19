import Router from "@koa/router";
import userController from "../controllers/userController.js";

const router = new Router();

router.get("/api/users", userController.getAllUsers);

export default router;
