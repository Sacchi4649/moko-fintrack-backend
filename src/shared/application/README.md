# Use Case Architecture - Generic Implementation

## Overview

Semua Use Case telah direfactor untuk menggunakan pattern generic yang konsisten. Setiap Use Case sekarang mengimplementasikan interface `UseCase<TResult, TParams>` dengan 2 generic type parameters:

1. **TResult**: Tipe data yang dikembalikan oleh Use Case
2. **TParams**: Tipe data parameter yang diterima oleh Use Case

## Interface UseCase

```typescript
export interface UseCase<TResult, TParams> {
  call(params: TParams): Promise<TResult>;
}
```

## Konsep Utama

### 1. Seragam Method Name

- Semua Use Case menggunakan method `call()` bukan `execute()`
- Method selalu menerima 1 parameter saja
- Method selalu mengembalikan Promise

### 2. Generic Type Parameters

- **TResult**: Menentukan tipe return value
- **TParams**: Menentukan tipe parameter input

### 3. NoParams untuk Use Case Tanpa Parameter

```typescript
export type NoParams = null;
export const NoParams = (): NoParams => null;
```

## Contoh Implementasi

### Use Case dengan Parameter DTO

```typescript
export class RegisterUserUseCase implements UseCase<User, RegisterUserDTO> {
  async call(params: RegisterUserDTO): Promise<User> {
    // Business logic here
  }
}
```

### Use Case dengan Parameter Primitive

```typescript
export class GetUserByIdUseCase implements UseCase<User, string> {
  async call(params: string): Promise<User> {
    // params adalah ID user (string)
  }
}
```

### Use Case dengan Parameter Complex

```typescript
export class ChangePasswordUseCase
  implements UseCase<User, ChangePasswordParams>
{
  async call(params: ChangePasswordParams): Promise<User> {
    // params.id dan params.dto
  }
}
```

### Use Case dengan NoParams

```typescript
export class GetSystemInfoUseCase implements UseCase<SystemInfo, NoParams> {
  async call(params: NoParams): Promise<SystemInfo> {
    // params akan bernilai null
  }
}
```

### Use Case dengan Array Return Type

```typescript
export class GetPlaylistsUseCase
  implements UseCase<Array<Playlist>, Array<number>>
{
  async call(params: Array<number>): Promise<Array<Playlist>> {
    // Return array of playlists
  }
}
```

## Daftar Use Case yang Telah Direfactor

| Use Case                | Return Type               | Parameter Type         | Deskripsi                  |
| ----------------------- | ------------------------- | ---------------------- | -------------------------- |
| `RegisterUserUseCase`   | `User`                    | `RegisterUserDTO`      | Registrasi user baru       |
| `LoginUserUseCase`      | `string`                  | `LoginUserDTO`         | Login dan return JWT token |
| `GetUserByIdUseCase`    | `User`                    | `string`               | Get user by ID             |
| `GetAllUsersUseCase`    | `PaginatedResponse<User>` | `GetAllUsersParams`    | Get paginated users        |
| `ChangePasswordUseCase` | `User`                    | `ChangePasswordParams` | Change user password       |
| `UpdateUserUseCase`     | `User`                    | `UpdateUserParams`     | Update user data           |
| `DeleteUserUseCase`     | `void`                    | `DeleteUserParams`     | Soft delete user           |

## Parameter Types

### Simple Parameters

- `string` - untuk ID atau parameter tunggal
- `number` - untuk parameter numerik
- `NoParams` - untuk Use Case tanpa parameter

### Complex Parameters

```typescript
// Composite parameters dengan ID dan DTO
export interface ChangePasswordParams {
  id: string;
  dto: ChangePasswordDTO;
}

// Parameters dengan multiple fields
export interface GetAllUsersParams {
  page: number;
  limit: number;
  sortField?: string;
  sortOrder?: "asc" | "desc";
  filters?: UserFilters;
}
```

## Cara Penggunaan

```typescript
// Dependency injection
const registerUseCase = new RegisterUserUseCase(userRepository);

// Penggunaan dengan parameter DTO
const newUser = await registerUseCase.call({
  username: "john_doe",
  password: "password123",
  name: "John Doe",
});

// Penggunaan dengan parameter primitive
const getUserUseCase = new GetUserByIdUseCase(userRepository);
const user = await getUserUseCase.call("user-123");

// Penggunaan dengan NoParams
const systemInfoUseCase = new GetSystemInfoUseCase();
const info = await systemInfoUseCase.call(NoParams());
```

## Keuntungan Pattern Ini

1. **Type Safety**: Compiler akan memvalidasi tipe parameter dan return value
2. **Konsistensi**: Semua Use Case memiliki struktur yang sama
3. **Readability**: Jelas tipe input dan output dari setiap Use Case
4. **Maintainability**: Mudah untuk menambah Use Case baru dengan pattern yang sama
5. **Contract Compliance**: Mengikuti prinsip kontrak yang jelas

## Migration Guide

Jika ada Use Case lama yang masih menggunakan `execute()`:

```typescript
// BEFORE
class OldUseCase {
  async execute(param1: string, param2: number): Promise<Result> {
    // logic
  }
}

// AFTER
interface OldUseCaseParams {
  param1: string;
  param2: number;
}

class NewUseCase implements UseCase<Result, OldUseCaseParams> {
  async call(params: OldUseCaseParams): Promise<Result> {
    // logic menggunakan params.param1 dan params.param2
  }
}
```
