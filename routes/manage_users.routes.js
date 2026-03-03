import express from "express";
import { validateUser } from "../middlewares/validateUser.js";
import * as userController from "../controllers/manage_user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorize.middleware.js";

const router = express.Router();
const ADMIN = "admin";

router
  .route("/")
  .get(authMiddleware, authorize(ADMIN), userController.getUsers)
  .post(
    authMiddleware,
    authorize(ADMIN),
    validateUser,
    userController.createUser,
  );

router
  .route("/:uuid")
  .get(authMiddleware, authorize(ADMIN), userController.getUserById)
  .put(authMiddleware, authorize(ADMIN), userController.updateUser)
  .delete(authMiddleware, authorize(ADMIN), userController.deleteUser);

export default router;
