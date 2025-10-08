import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { authentication } from "../../../../middlewares/authentication";
import { createUserValidator } from "../validators/createUser.validator";
import { loginValidator } from "../validators/login.validator";
import { updateUserValidator } from "../validators/updateUser.validator";
import { changePasswordValidator } from "../validators/changePassword.validator";

/**
 * User Routes - HTTP Route Definitions
 * Maps HTTP endpoints to controller methods
 */
export class UserRoutes {
  private router: Router;
  private userController: UserController;

  constructor() {
    this.router = Router();
    this.userController = new UserController();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    const routerPath = "users";

    // Public routes
    this.router.post(
      `/${routerPath}/login`,
      loginValidator,
      this.userController.login
    );

    this.router.post(
      `/${routerPath}/register`,
      createUserValidator,
      this.userController.register
    );

    // Protected routes (require authentication)
    this.router.get(
      `/${routerPath}/`,
      authentication,
      this.userController.getUsers
    );

    this.router.get(
      `/${routerPath}/:id`,
      authentication,
      this.userController.getUserById
    );

    this.router.post(
      `/${routerPath}/`,
      authentication,
      createUserValidator,
      this.userController.createUser
    );

    this.router.put(
      `/${routerPath}/:id`,
      authentication,
      updateUserValidator,
      this.userController.updateUser
    );

    this.router.patch(
      `/${routerPath}/:id/password`,
      authentication,
      changePasswordValidator,
      this.userController.changePassword
    );

    this.router.delete(
      `/${routerPath}/:id`,
      authentication,
      this.userController.deleteUser
    );
  }

  getRouter(): Router {
    return this.router;
  }
}

// Export router instance
export const userRoutes = new UserRoutes().getRouter();
