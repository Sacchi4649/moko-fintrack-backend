"use strict";
import { Router } from "express";
import { userRoutes } from "./modules/user/presentation/routes/UserRoutes";

const router = Router();

router.use(userRoutes);
export default router;
