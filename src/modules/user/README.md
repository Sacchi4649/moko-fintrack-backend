# User Module - Clean Architecture Implementation

This module demonstrates a complete clean architecture implementation with proper separation of concerns and testability.

## 🏗️ **Architecture Overview**

```
src/modules/user/
├── domain/                     # Domain Layer (Pure Business Logic)
│   ├── entities/
│   │   └── User.ts            # Pure domain entity (no methods)
│   └── repositories/
│       └── IUserRepository.ts # Repository interface (no implementation)
│
├── application/               # Application Layer (Use Cases)
│   ├── dto/
│   │   └── UserDTO.ts        # Data Transfer Objects
│   └── usecases/
│       ├── RegisterUserUseCase.ts
│       ├── LoginUserUseCase.ts
│       ├── GetAllUsersUseCase.ts
│       ├── GetUserByIdUseCase.ts
│       ├── UpdateUserUseCase.ts
│       ├── ChangePasswordUseCase.ts
│       └── DeleteUserUseCase.ts
│
├── infrastructure/           # Infrastructure Layer (External Concerns)
│   ├── mappers/
│   │   └── UserMapper.ts    # Entity ↔ Raw data conversion
│   ├── repositories/
│   │   ├── PrismaUserRepository.ts
│   │   └── TypeORMUserRepository.example.ts
│   └── factories/
│       └── UserRepositoryFactory.ts
│
├── presentation/            # Presentation Layer (HTTP Interface)
│   ├── controllers/
│   │   └── UserController.ts
│   ├── routes/
│   │   └── UserRoutes.ts
│   └── validators/
│       ├── createUser.validator.ts
│       ├── login.validator.ts
│       ├── updateUser.validator.ts
│       └── changePassword.validator.ts
│
└── __tests__/              # Tests
    └── unit/
        └── usecases/
            └── RegisterUserUseCase.test.ts
```

## 🔄 **Request Flow**

```
HTTP Request
    ↓
Routes (UserRoutes.ts)
    ↓
Validators (Zod validation)
    ↓
Controller (UserController.ts)
    ↓
Use Case (RegisterUserUseCase.ts)
    ↓
Repository Interface (IUserRepository.ts)
    ↓
Repository Implementation (PrismaUserRepository.ts)
    ↓
Mapper (UserMapper.ts)
    ↓
Database (Prisma/TypeORM/etc.)
```

## 🎯 **Layer Responsibilities**

### **Domain Layer**

- **Pure business entities** - No framework dependencies
- **Repository interfaces** - Define what operations are needed
- **Business rules** - Core domain logic
- **Value objects** - Immutable data structures

### **Application Layer**

- **Use cases** - Orchestrate business operations
- **DTOs** - Data contracts between layers
- **Application services** - Coordinate multiple use cases
- **Business logic** - Application-specific rules

### **Infrastructure Layer**

- **Repository implementations** - Data access logic
- **Mappers** - Convert between domain entities and raw data
- **External services** - APIs, file systems, etc.
- **Database connections** - ORM configurations

### **Presentation Layer**

- **Controllers** - Handle HTTP requests/responses
- **Routes** - Define API endpoints
- **Validators** - Input validation
- **Middleware** - Cross-cutting concerns

## ✅ **Benefits**

### **1. Testability**

```typescript
// Easy to test use cases in isolation
const mockRepository = new MockUserRepository();
const useCase = new RegisterUserUseCase(mockRepository);
const result = await useCase.execute(dto);
```

### **2. ORM Flexibility**

```typescript
// Switch from Prisma to TypeORM by changing factory
// Use cases and controllers remain unchanged
const repository = UserRepositoryFactory.create("typeorm");
```

### **3. Dependency Inversion**

```typescript
// Use cases depend on interfaces, not implementations
class RegisterUserUseCase {
  constructor(private userRepository: IUserRepository) {}
}
```

### **4. Single Responsibility**

- Controllers only handle HTTP
- Use cases only contain business logic
- Repositories only handle data access
- Mappers only handle data conversion

## 🚀 **Usage Examples**

### **Creating a New Use Case**

```typescript
export class ActivateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(userId: string): Promise<User> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    // Business logic here
    return await this.userRepository.update(userId, {
      isActive: true,
    });
  }
}
```

### **Adding a New Endpoint**

```typescript
// 1. Add method to controller
activateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await this.activateUserUseCase.execute(req.params.id);
    res.json({ success: true, data: this.toResponseDTO(user) });
  } catch (error) {
    next(error);
  }
};

// 2. Add route
this.router.patch(
  `/${routerPath}/:id/activate`,
  this.userController.activateUser
);
```

### **Switching ORMs**

```typescript
// 1. Create new mapper
export class TypeORMUserMapper extends BaseMapper<User, TypeORMUser> {
  toDomain(raw: TypeORMUser): User { /* implementation */ }
  toRaw(domain: User): TypeORMUser { /* implementation */ }
}

// 2. Create new repository
export class TypeORMUserRepository implements IUserRepository {
  constructor(private mapper: TypeORMUserMapper) {}
  // Implement all methods
}

// 3. Update factory
case "typeorm":
  repository = new TypeORMUserRepository();
  break;

// 4. Update config
export const DATABASE_CONFIG = {
  current: "typeorm" as const,
  typeorm: { enabled: true },
};
```

## 🧪 **Testing Strategy**

### **Unit Tests**

- Test use cases with mock repositories
- Test mappers with sample data
- Test validators with various inputs

### **Integration Tests**

- Test repository implementations with real database
- Test complete request flow
- Test error handling

### **E2E Tests**

- Test complete user journeys
- Test API endpoints
- Test authentication flows

## 📝 **Development Guidelines**

### **Adding New Features**

1. Start with domain entity (if needed)
2. Define repository interface methods
3. Create use case with business logic
4. Implement repository with mapper
5. Add controller method
6. Add route and validation
7. Write tests

### **Modifying Existing Features**

1. Update domain entity (if needed)
2. Modify use case business logic
3. Update repository implementation
4. Adjust mapper if needed
5. Update controller/routes
6. Update tests

### **Best Practices**

- Keep domain entities pure (no methods)
- Use dependency injection everywhere
- Write tests for all use cases
- Keep controllers thin
- Use mappers for all data conversion
- Follow SOLID principles

This architecture ensures your code is **maintainable**, **testable**, and **flexible** for future changes! 🚀
