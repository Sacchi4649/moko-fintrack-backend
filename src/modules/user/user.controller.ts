"use strict";

import { Request, Response, NextFunction } from "express";
import { registerUseCase } from "./usecases/register.usecase";
import { loginUseCase } from "./usecases/login.usecase";
import { getAllUsersUseCase } from "./usecases/getAllUsers.usecase";
import { getUserByIdUseCase } from "./usecases/getUserById.usecase";
import { createUserUseCase } from "./usecases/createUser.usecase";
import { updateUserUseCase } from "./usecases/updateUser.usecase";
import { updatePasswordUseCase } from "./usecases/updatePassword.usecase";
import { deleteUserUseCase } from "./usecases/deleteUser.usecase";
import { AuthenticatedRequest } from "../../middlewares/authentication";
import {
  getFiltersFromQuery,
  getPaginationAndSortingParams,
} from "../../utils/paginateUtil";
import {
  APP_REQUEST_HASH_ID_KEY,
  validateHashIdempotent,
} from "../../utils/validateHashIdempotent";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    validateHashIdempotent(req);

    const userData = {
      ...req.body,
      requestHashId: req.header(APP_REQUEST_HASH_ID_KEY) ?? null,
    };

    const user = await registerUseCase(userData);

    return res.status(201).json({
      success: true,
      message: "Registrasi berhasil!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { username, password } = req.body;

    const token = await loginUseCase({ username, password });

    return res.status(200).json({
      success: true,
      message: "Login berhasil!",
      data: { token },
    });
  } catch (error) {
    next(error);
  }
};

export const getUsers = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { page, limit, sortField, sortOrder } =
      getPaginationAndSortingParams(req);

    const filters = getFiltersFromQuery(req);

    const result = await getAllUsersUseCase({
      page,
      limit,
      sortField,
      sortOrder,
      filters,
    });

    const pagination = result.pagination;

    return res.status(200).json({
      success: true,
      message: "Seluruh data pengguna berhasil diambil!",
      data: result.data,
      meta: { pagination },
    });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await getUserByIdUseCase(String(req.params.id));

    return res.status(200).json({
      success: true,
      message: "Data pengguna ditemukan!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    validateHashIdempotent(req);

    const userData = {
      ...req.body,
      requestHashId: req.header(APP_REQUEST_HASH_ID_KEY) ?? null,
      createdBy: (req as AuthenticatedRequest).user?.id as string,
    };

    const user = await createUserUseCase(userData);

    return res.status(201).json({
      success: true,
      message: "Data pengguna baru berhasil dibuat!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await updateUserUseCase(String(req.params.id), {
      ...req.body,
      updatedBy: (req as AuthenticatedRequest).user?.id as string,
    });

    return res.status(200).json({
      success: true,
      message: "Data pengguna berhasil diperbarui!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePassword = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await updatePasswordUseCase(String(req.params.id), {
      ...req.body,
      updatedBy: (req as AuthenticatedRequest).user?.id ?? null,
    });

    return res.status(200).json({
      success: true,
      message: "Password berhasil diperbarui!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const deletedUser = await deleteUserUseCase(
      String(req.params.id),
      (req as AuthenticatedRequest).user?.id as string,
    );

    res.status(200).json({
      success: true,
      message: "Data pengguna berhasil dihapus!",
      data: deletedUser,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  register,
  login,
  getUsers,
  getUserById,
  createUser,
  updateUser,
  updatePassword,
  deleteUser,
};
