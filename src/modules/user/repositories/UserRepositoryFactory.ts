import { IUserRepository } from "./IUserRepository";
import { PrismaUserRepository } from "./user.prisma.repository";
import { DATABASE_CONFIG, DatabaseType } from "../../../config/database.config";
// import { TypeORMUserRepository } from "./user.typeorm.repository";
// import { SequelizeUserRepository } from "./user.sequelize.repository";

export class UserRepositoryFactory {
  private static instances: Map<DatabaseType, IUserRepository> = new Map();

  static create(type: DatabaseType = DATABASE_CONFIG.current): IUserRepository {
    if (this.instances.has(type)) {
      return this.instances.get(type)!;
    }

    let repository: IUserRepository;

    switch (type) {
      case "prisma":
        if (!DATABASE_CONFIG.prisma.enabled) {
          throw new Error("Prisma is not enabled in configuration");
        }
        repository = new PrismaUserRepository();
        break;
      case "typeorm":
        if (!DATABASE_CONFIG.typeorm.enabled) {
          throw new Error("TypeORM is not enabled in configuration");
        }
        // TODO: Implement TypeORM repository
        throw new Error("TypeORM repository not implemented yet");
      case "sequelize":
        if (!DATABASE_CONFIG.sequelize.enabled) {
          throw new Error("Sequelize is not enabled in configuration");
        }
        // TODO: Implement Sequelize repository
        throw new Error("Sequelize repository not implemented yet");
      default:
        throw new Error(`Unsupported repository type: ${type}`);
    }

    this.instances.set(type, repository);
    return repository;
  }

  static getInstance(
    type: DatabaseType = DATABASE_CONFIG.current
  ): IUserRepository {
    const instance = this.instances.get(type);
    if (!instance) {
      return this.create(type);
    }
    return instance;
  }

  static getCurrentRepository(): IUserRepository {
    return this.getInstance(DATABASE_CONFIG.current);
  }
}
