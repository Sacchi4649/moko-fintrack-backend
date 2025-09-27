"use strict";
import userController from "./user.controller";
import { Router } from "express";
import { authentication } from "../../middlewares/authentication";
import { createUserValidator } from "./validators/createUser.validator";
// import { validateReqBody } from "../../middlewares/validateReqBody";
import { loginValidator } from "./validators/login.validator";
import { updateUserValidator } from "./validators/updateUser.validator";
import { changePasswordValidator } from "./validators/changePassword.validator";
const router = Router();

const routerPath = "users";

router.post(
  `/${routerPath}/login`,
  // validateReqBody(loginValidator),
  userController.login
);
router.post(
  `/${routerPath}/register`,
  // validateReqBody(createUserValidator),
  userController.register
);
router.get(`/${routerPath}/`, authentication, userController.getUsers);
router.get(`/${routerPath}/:id`, authentication, userController.getUserById);
router.post(
  `/${routerPath}/`,
  authentication,
  // validateReqBody(createUserValidator),
  userController.createUser
);
router.put(
  `/${routerPath}/:id`,
  authentication,
  // validateReqBody(updateUserValidator),
  userController.updateUser
);
router.patch(
  `/${routerPath}/:id/password`,
  authentication,
  // validateReqBody(changePasswordValidator),
  userController.updatePassword
);
router.delete(`/${routerPath}/:id`, authentication, userController.deleteUser);

export { router as userRoutes };
