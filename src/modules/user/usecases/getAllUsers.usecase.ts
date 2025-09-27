import { IPagination } from "../../../types/pagination.types";
import { UserRepositoryFactory } from "../repositories/UserRepositoryFactory";

const userRepository = UserRepositoryFactory.getCurrentRepository();

export const getAllUsersUseCase = async ({
  page,
  limit,
  sortField,
  sortOrder,
  filters,
}: IPagination) => {
  if (!page || !limit) {
    throw {
      message: "Page dan limit harus diisi untuk pagination",
      name: "BadRequestError",
    };
  }

  const offset = (page - 1) * limit;

  const [users, total] = await Promise.all([
    userRepository.findAll({
      offset,
      limit,
      sortField,
      sortOrder,
      filters,
    }),
    userRepository.countAll({ filters }),
  ]);

  const pageCount = Math.ceil(total / limit);

  return {
    data: users,
    pagination: {
      page,
      limit,
      pageCount,
      total,
    },
  };
};
