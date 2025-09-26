import { Prisma } from "@prisma/client";
import prisma from "../libs/prisma";
import { defaultExcludedField } from "../../utils/defaultExcludedField";
import { IPagination } from "../../types/pagination.types";
import { getUploader } from "../libs/uploader";

const allowedFields = ["username", "name", "phone", "email"];

const userRepository = {
  findAll: async (
    { offset, limit, sortField, sortOrder, filters }: IPagination,
    tx?: Prisma.TransactionClient,
  ) => {
    const client = tx || prisma;
    const where: any = { deletedAt: null };
    for (const key in filters) {
      if (allowedFields.includes(key)) {
        where[key] = {
          contains: filters[key],
          mode: "insensitive",
        };
      }
    }

    return await client.user.findMany({
      where,
      orderBy: {
        [sortField]: sortOrder,
      },
      skip: offset,
      take: limit,
      omit: {
        ...defaultExcludedField,
        password: true,
        avatarReffId: true,
        avatarReffType: true,
      },
    });
  },

  countAll: async (
    { filters }: { filters: Record<string, string> },
    tx?: Prisma.TransactionClient,
  ) => {
    const client = tx || prisma;
    const where: any = { deletedAt: null };
    for (const key in filters) {
      if (allowedFields.includes(key)) {
        where[key] = {
          contains: filters[key],
          mode: "insensitive",
        };
      }
    }
    return await client.user.count({ where });
  },

  findById: async (id: string, tx?: Prisma.TransactionClient) => {
    const client = tx || prisma;
    return await client.user.findUnique({
      where: { id, deletedAt: null },
      omit: {
        ...defaultExcludedField,
        password: true,
      },
    });
  },

  findPassword: async (id: string, tx?: Prisma.TransactionClient) => {
    const client = tx || prisma;
    return await client.user.findUnique({
      where: { id, deletedAt: null },
      select: {
        password: true,
      },
    });
  },

  findProfile: async (id: string, tx?: Prisma.TransactionClient) => {
    const client = tx || prisma;
    return await client.user.findUnique({
      where: { id, deletedAt: null },
      omit: {
        ...defaultExcludedField,
        password: true,
      },
    });
  },

  findByUsername: async (username: string, tx?: Prisma.TransactionClient) => {
    const client = tx || prisma;
    return await client.user.findUnique({
      where: { username, deletedAt: null },
      omit: {
        ...defaultExcludedField,
      },
    });
  },

  create: async (
    data: Prisma.UserCreateInput,
    tx?: Prisma.TransactionClient,
  ) => {
    const client = tx || prisma;
    const requestHashId = data.requestHashId;
    if (!requestHashId) {
      throw {
        name: "BadRequestError",
        message: "App-Request-Hash-Id tidak boleh kosong!.",
      };
    }
    return await client.user.upsert({
      where: { requestHashId },
      create: data,
      update: data,
      omit: {
        ...defaultExcludedField,
        password: true,
        avatarReffId: true,
        avatarReffType: true,
      },
    });
  },

  update: async (
    id: string,
    data: Prisma.UserUpdateInput,
    tx?: Prisma.TransactionClient,
  ) => {
    const client = tx || prisma;
    return await client.user.update({
      where: { id, deletedAt: null },
      data,
      omit: {
        ...defaultExcludedField,
        password: true,
        avatarReffId: true,
        avatarReffType: true,
      },
    });
  },

  delete: async (id: string, userId: string, tx?: Prisma.TransactionClient) => {
    const client = tx || prisma;
    const deletedUser = await client.user.update({
      where: { id },
      data: { deletedAt: new Date(), deletedBy: userId },
      omit: {
        ...defaultExcludedField,
        password: true,
      },
    });

    if (deletedUser.avatarReffId && deletedUser.avatarReffType) {
      try {
        const uploader = getUploader(deletedUser.avatarReffType);
        await uploader.delete(deletedUser.avatarReffId);
      } catch (error) {
        throw {
          message: `Gagal menghapus file dari ${deletedUser.avatarReffType}`,
          name: "FileDeleteError",
        };
      }
    }
    return null;
  },
};

export default userRepository;
