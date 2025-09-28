# Repository Template System

Sistem template repository yang menyediakan operasi CRUD standar dan dapat di-extend untuk kebutuhan khusus.

## 🏗️ **Architecture Overview**

```
src/libs/database/repositories/
├── IBaseRepository.ts           # Interface untuk operasi CRUD standar
├── BasePrismaRepository.ts      # Abstract class untuk Prisma
├── ExtendedPrismaRepository.ts  # Extended class dengan operasi tambahan
└── index.ts                     # Export semua interfaces
```

## 📋 **Available Interfaces**

### **1. IBaseRepository**

Interface dasar untuk operasi CRUD standar:

```typescript
interface IBaseRepository<T, CreateData, UpdateData, Filters> {
  // Create operations
  create(data: CreateData): Promise<T>;
  createOrUpdate(data: CreateData & { requestHashId?: string }): Promise<T>;

  // Read operations
  findById(id: string): Promise<T | null>;
  findAll(
    params: IPagination & { filters?: Filters }
  ): Promise<PaginatedResponse<T>>;
  count(filters?: Filters): Promise<number>;

  // Update operations
  update(id: string, data: UpdateData): Promise<T>;

  // Delete operations
  softDelete(id: string, deletedBy: string): Promise<void>;
  destroy(id: string): Promise<void>; // Hard delete
}
```

### **2. IExtendedRepository**

Interface extended dengan operasi tambahan:

```typescript
interface IExtendedRepository<T, CreateData, UpdateData, Filters>
  extends IBaseRepository<T, CreateData, UpdateData, Filters> {
  // Additional find operations
  findByField(field: string, value: any): Promise<T | null>;
  findByFields(filters: Partial<Filters>): Promise<T[]>;

  // Bulk operations
  createMany(data: CreateData[]): Promise<T[]>;
  updateMany(ids: string[], data: Partial<UpdateData>): Promise<T[]>;
  softDeleteMany(ids: string[], deletedBy: string): Promise<void>;

  // Exists operations
  exists(id: string): Promise<boolean>;
  existsByField(field: string, value: any): Promise<boolean>;
}
```

## 🚀 **How to Use**

### **Step 1: Define Your Entity Interface**

```typescript
// User.entity.ts
export interface User {
  readonly id: string;
  readonly username: string;
  readonly password: string;
  // ... other properties
}
```

### **Step 2: Define Data Types**

```typescript
// IUserRepository.ts
export interface CreateUserData {
  username: string;
  password: string;
  name?: string;
  // ... other properties
}

export interface UpdateUserData {
  username?: string;
  password?: string;
  name?: string;
  // ... other properties
}

export interface UserFilters {
  username?: string;
  name?: string;
  // ... other filters
}
```

### **Step 3: Create Repository Interface**

```typescript
// IUserRepository.ts
export interface IUserRepository
  extends IExtendedRepository<
    User,
    CreateUserData,
    UpdateUserData,
    UserFilters
  > {
  // User-specific methods
  findByUsername(username: string): Promise<User | null>;
  findPassword(id: string): Promise<{ password: string } | null>;
}
```

### **Step 4: Implement Repository**

```typescript
// user.prisma.repository.ts
export class PrismaUserRepository
  extends ExtendedPrismaRepository<
    User,
    CreateUserData,
    UpdateUserData,
    UserFilters
  >
  implements IUserRepository
{
  constructor() {
    super("user"); // Model name
  }

  // Implement abstract methods
  protected mapToEntity(prismaData: any): User {
    return {
      id: prismaData.id,
      username: prismaData.username,
      // ... map other fields
    };
  }

  protected buildWhereClause(filters?: UserFilters): any {
    return this.buildDefaultWhereClause(filters || {});
  }

  protected buildOrderByClause(sortField: string, sortOrder: string): any {
    return this.buildDefaultOrderByClause(sortField, sortOrder);
  }

  // User-specific methods
  async findByUsername(username: string): Promise<User | null> {
    return this.findByUniqueField("username", username);
  }

  async findPassword(id: string): Promise<{ password: string } | null> {
    // Custom implementation
  }
}
```

## ✨ **Available Operations**

### **Standard CRUD Operations:**

- ✅ `create(data)` - Create new record
- ✅ `createOrUpdate(data)` - Create or update based on requestHashId
- ✅ `findById(id)` - Find by ID
- ✅ `findAll(params)` - Find all with pagination and filters
- ✅ `count(filters)` - Count records
- ✅ `update(id, data)` - Update record
- ✅ `softDelete(id, deletedBy)` - Soft delete
- ✅ `destroy(id)` - Hard delete

### **Extended Operations:**

- ✅ `findByField(field, value)` - Find by specific field
- ✅ `findByFields(filters)` - Find by multiple fields
- ✅ `createMany(data[])` - Create multiple records
- ✅ `updateMany(ids[], data)` - Update multiple records
- ✅ `softDeleteMany(ids[], deletedBy)` - Soft delete multiple
- ✅ `exists(id)` - Check if record exists
- ✅ `existsByField(field, value)` - Check if field value exists

### **Helper Methods:**

- ✅ `findByUniqueField(field, value)` - Find by unique field
- ✅ `findWithCustomWhere(whereClause)` - Find with custom where
- ✅ `findFirstWithCustomWhere(whereClause)` - Find first with custom where

## 🎯 **Benefits**

### **✅ Consistency**

- Semua repository memiliki operasi yang sama
- Interface yang konsisten di seluruh aplikasi
- Pattern yang sama untuk semua entity

### **✅ Reusability**

- Template yang bisa digunakan untuk entity apapun
- Operasi CRUD standar sudah siap pakai
- Mudah untuk menambah entity baru

### **✅ Maintainability**

- Kode yang lebih clean dan terorganisir
- Mudah untuk di-maintain dan di-debug
- Perubahan di base class otomatis ter-apply ke semua repository

### **✅ Testability**

- Mudah untuk di-mock dan di-test
- Interface yang jelas untuk unit testing
- Dependency injection yang mudah

### **✅ Extensibility**

- Mudah untuk menambah operasi baru
- Bisa override method yang sudah ada
- Flexible untuk kebutuhan khusus

## 📝 **Example Usage**

```typescript
// In your usecase
const userRepository = UserRepositoryFactory.getCurrentRepository();

// Standard operations
const user = await userRepository.create(userData);
const users = await userRepository.findAll({ page: 1, limit: 10 });
const count = await userRepository.count({ username: "john" });

// Extended operations
const userByEmail = await userRepository.findByField(
  "email",
  "john@example.com"
);
const exists = await userRepository.exists("user-id");
const users = await userRepository.findByFields({ name: "John", active: true });

// User-specific operations
const user = await userRepository.findByUsername("john_doe");
const password = await userRepository.findPassword("user-id");
```

## 🔄 **Adding New Repository**

1. **Create entity interface**
2. **Define data types** (CreateData, UpdateData, Filters)
3. **Create repository interface** extending IExtendedRepository
4. **Implement repository** extending ExtendedPrismaRepository
5. **Add to factory** for easy access

Template ini memberikan **consistency**, **reusability**, dan **maintainability** yang tinggi untuk semua repository di aplikasi Anda! 🚀
