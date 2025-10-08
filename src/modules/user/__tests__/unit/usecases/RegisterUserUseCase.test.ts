/**
 * Example Unit Test for Use Case
 * Shows how clean architecture makes testing easy
 * Use cases can be tested in isolation with mock repositories
 */

import { RegisterUserUseCase } from "../../../application/usecases/RegisterUserUseCase";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { User } from "../../../domain/entities/User";
import { RegisterUserDTO } from "../../../application/dto/UserDTO";

// Mock repository implementation
class MockUserRepository implements IUserRepository {
  private users: User[] = [];

  async create(data: any): Promise<User> {
    const user: User = {
      id: "mock-id",
      username: data.username,
      password: data.password,
      name: data.name,
      phone: data.phone,
      email: data.email,
      avatar: data.avatar,
      avatarReffId: data.avatarReffId,
      avatarReffType: data.avatarReffType,
      createdAt: new Date(),
      createdBy: data.createdBy,
      updatedAt: null,
      updatedBy: null,
      deletedAt: null,
      deletedBy: null,
      requestHashId: data.requestHashId,
    };
    this.users.push(user);
    return user;
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.users.find((u) => u.username === username) || null;
  }

  // Other methods would be implemented for complete mock
  async createOrUpdate(data: any): Promise<User> {
    throw new Error("Not implemented");
  }
  async findById(id: string): Promise<User | null> {
    throw new Error("Not implemented");
  }
  async findPassword(id: string): Promise<{ password: string } | null> {
    throw new Error("Not implemented");
  }
  async findAll(params: any): Promise<any> {
    throw new Error("Not implemented");
  }
  async count(filters?: any): Promise<number> {
    throw new Error("Not implemented");
  }
  async update(id: string, data: any): Promise<User> {
    throw new Error("Not implemented");
  }
  async softDelete(id: string, deletedBy: string): Promise<void> {
    throw new Error("Not implemented");
  }
  async destroy(id: string): Promise<void> {
    throw new Error("Not implemented");
  }
  async exists(id: string): Promise<boolean> {
    throw new Error("Not implemented");
  }
  async existsByUsername(username: string): Promise<boolean> {
    throw new Error("Not implemented");
  }
}

describe("RegisterUserUseCase", () => {
  let useCase: RegisterUserUseCase;
  let mockRepository: MockUserRepository;

  beforeEach(() => {
    mockRepository = new MockUserRepository();
    useCase = new RegisterUserUseCase(mockRepository);
  });

  describe("execute", () => {
    it("should register a new user successfully", async () => {
      // Arrange
      const dto: RegisterUserDTO = {
        username: "testuser",
        password: "password123",
        name: "Test User",
        email: "test@example.com",
      };

      // Act
      const result = await useCase.execute(dto);

      // Assert
      expect(result).toBeDefined();
      expect(result.username).toBe(dto.username);
      expect(result.name).toBe(dto.name);
      expect(result.email).toBe(dto.email);
      expect(result.password).not.toBe(dto.password); // Should be hashed
    });

    it("should throw error if username already exists", async () => {
      // Arrange
      const dto: RegisterUserDTO = {
        username: "existinguser",
        password: "password123",
      };

      // Create existing user
      await mockRepository.create({
        username: "existinguser",
        password: "hashedpassword",
      });

      // Act & Assert
      await expect(useCase.execute(dto)).rejects.toThrow(
        "Username sudah digunakan!"
      );
    });

    it("should hash the password before saving", async () => {
      // Arrange
      const dto: RegisterUserDTO = {
        username: "testuser",
        password: "plainpassword",
      };

      // Act
      const result = await useCase.execute(dto);

      // Assert
      expect(result.password).not.toBe("plainpassword");
      expect(result.password).toMatch(/^\$2[aby]\$\d+\$/); // bcrypt hash pattern
    });
  });
});

/*
To run tests:
1. Install testing dependencies: npm install --save-dev jest @types/jest ts-jest
2. Configure jest.config.js
3. Run: npm test

Benefits of this architecture for testing:
- Use cases can be tested in isolation
- No database dependencies in unit tests
- Easy to mock repositories
- Business logic is separated and testable
- Fast test execution
*/
