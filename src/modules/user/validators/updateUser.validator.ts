import { createUserValidator } from "./createUser.validator";

export const updateUserValidator = createUserValidator.partial().strict();
