/**
 * Example TypeORM Implementation
 * This shows how easy it is to switch ORMs with clean architecture
 * Only the mapper and repository implementation need to change
 * Use cases and controllers remain unchanged
 */

import { User } from "../../domain/entities/User";
import {
  IUserRepository,
  CreateUserData,
  UpdateUserData,
  UserFilters,
} from "../../domain/repositories/IUserRepository";
import { BaseRepository } from "../../../../shared/infrastructure/repositories/IBaseRepository";
import {
  IPagination,
  PaginatedResponse,
} from "../../../../types/pagination.types";

// TypeORM Entity (would be defined with decorators)
interface TypeORMUser {
  id: string;
  username: string;
  password: string;
  name?: string | null;
  phone?: string | null;
  email?: string | null;
  avatar?: string | null;
  avatarReffId?: string | null;
  avatarReffType?: string | null;
  createdAt: Date;
  createdBy?: string | null;
  updatedAt?: Date | null;
  updatedBy?: string | null;
  deletedAt?: Date | null;
  deletedBy?: string | null;
  requestHashId?: string | null;
}

// TypeORM Mapper
class TypeORMUserMapper {
  toDomain(typeormUser: TypeORMUser): User {
    return {
      id: typeormUser.id,
      username: typeormUser.username,
      password: typeormUser.password,
      name: typeormUser.name,
      phone: typeormUser.phone,
      email: typeormUser.email,
      avatar: typeormUser.avatar,
      avatarReffId: typeormUser.avatarReffId,
      avatarReffType: typeormUser.avatarReffType,
      createdAt: typeormUser.createdAt,
      createdBy: typeormUser.createdBy,
      updatedAt: typeormUser.updatedAt,
      updatedBy: typeormUser.updatedBy,
      deletedAt: typeormUser.deletedAt,
      deletedBy: typeormUser.deletedBy,
      requestHashId: typeormUser.requestHashId,
    };
  }

  toRaw(user: User): TypeORMUser {
    return {
      id: user.id,
      username: user.username,
      password: user.password,
      name: user.name,
      phone: user.phone,
      email: user.email,
      avatar: user.avatar,
      avatarReffId: user.avatarReffId,
      avatarReffType: user.avatarReffType,
      createdAt: user.createdAt,
      createdBy: user.createdBy,
      updatedAt: user.updatedAt,
      updatedBy: user.updatedBy,
      deletedAt: user.deletedAt,
      deletedBy: user.deletedBy,
      requestHashId: user.requestHashId,
    };
  }

  toDomainArray(typeormUsers: TypeORMUser[]): User[] {
    return typeormUsers.map((user) => this.toDomain(user));
  }
}

// TypeORM Repository Implementation
export class TypeORMUserRepository
  extends BaseRepository<
    User,
    CreateUserData,
    UpdateUserData,
    UserFilters,
    TypeORMUser
  >
  implements IUserRepository
{
  // private dataSource: DataSource; // Would be injected
  private mapper: TypeORMUserMapper;

  constructor() {
    super();
    this.mapper = new TypeORMUserMapper();
  }

  // Mapper methods
  protected mapToEntity(raw: TypeORMUser): User {
    return this.mapper.toDomain(raw);
  }

  protected mapFromEntity(entity: Partial<User>): Partial<TypeORMUser> {
    // Implementation would convert partial User to partial TypeORMUser
    return entity as any;
  }

  // Query building methods
  protected buildWhereClause(filters?: UserFilters): any {
    const where: any = {
      deletedAt: null,
    };

    if (filters?.username) {
      where.username = { $like: `%${filters.username}%` };
    }

    if (filters?.name) {
      where.name = { $like: `%${filters.name}%` };
    }

    if (filters?.phone) {
      where.phone = { $like: `%${filters.phone}%` };
    }

    if (filters?.email) {
      where.email = { $like: `%${filters.email}%` };
    }

    return where;
  }

  protected buildOrderByClause(sortField: string, sortOrder: string): any {
    return { [sortField]: sortOrder.toUpperCase() };
  }

  // Repository implementation (would use TypeORM methods)
  async create(data: CreateUserData): Promise<User> {
    // const repository = this.dataSource.getRepository(UserEntity);
    // const entity = repository.create(data);
    // const savedEntity = await repository.save(entity);
    // return this.mapToEntity(savedEntity);
    throw new Error("TypeORM implementation not completed - example only");
  }

  async createOrUpdate(
    data: CreateUserData & { requestHashId?: string }
  ): Promise<User> {
    throw new Error("TypeORM implementation not completed - example only");
  }

  async findById(id: string): Promise<User | null> {
    // const repository = this.dataSource.getRepository(UserEntity);
    // const entity = await repository.findOne({
    //   where: { id, deletedAt: null }
    // });
    // return entity ? this.mapToEntity(entity) : null;
    throw new Error("TypeORM implementation not completed - example only");
  }

  async findByUsername(username: string): Promise<User | null> {
    throw new Error("TypeORM implementation not completed - example only");
  }

  async findPassword(id: string): Promise<{ password: string } | null> {
    throw new Error("TypeORM implementation not completed - example only");
  }

  async findAll(
    params: IPagination & { filters?: UserFilters }
  ): Promise<PaginatedResponse<User>> {
    throw new Error("TypeORM implementation not completed - example only");
  }

  async count(filters?: UserFilters): Promise<number> {
    throw new Error("TypeORM implementation not completed - example only");
  }

  async update(id: string, data: UpdateUserData): Promise<User> {
    throw new Error("TypeORM implementation not completed - example only");
  }

  async softDelete(id: string, deletedBy: string): Promise<void> {
    throw new Error("TypeORM implementation not completed - example only");
  }

  async destroy(id: string): Promise<void> {
    throw new Error("TypeORM implementation not completed - example only");
  }

  async exists(id: string): Promise<boolean> {
    throw new Error("TypeORM implementation not completed - example only");
  }

  async existsByUsername(username: string): Promise<boolean> {
    throw new Error("TypeORM implementation not completed - example only");
  }
}

/*
To implement TypeORM:
1. Install TypeORM: npm install typeorm reflect-metadata
2. Create TypeORM entities with decorators
3. Set up DataSource configuration
4. Implement all repository methods using TypeORM Repository API
5. Update UserRepositoryFactory to create TypeORMUserRepository
6. Update database.config.ts to enable TypeORM

The beauty of clean architecture:
- Use cases don't change
- Controllers don't change  
- Only repository implementation and mapper change
- Easy to switch between ORMs
*/
