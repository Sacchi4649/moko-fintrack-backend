"use strict";
import { Router } from "express";
import { userRoutes } from "./modules/user/user.routes";

const router = Router();

router.use(userRoutes);
export default router;
