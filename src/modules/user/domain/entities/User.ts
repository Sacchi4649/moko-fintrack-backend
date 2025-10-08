/**
 * Pure Domain Entity - No methods, only data structure
 * This represents the core business concept of a User
 */
export interface User {
  readonly id: string;
  readonly username: string;
  readonly password: string;
  readonly name?: string | null;
  readonly phone?: string | null;
  readonly email?: string | null;
  readonly avatar?: string | null;
  readonly avatarReffId?: string | null;
  readonly avatarReffType?: string | null;
  readonly createdAt: Date;
  readonly createdBy?: string | null;
  readonly updatedAt?: Date | null;
  readonly updatedBy?: string | null;
  readonly deletedAt?: Date | null;
  readonly deletedBy?: string | null;
  readonly requestHashId?: string | null;
}

/**
 * Value Objects for User domain
 */
export interface UserProfile {
  readonly id: string;
  readonly username: string;
  readonly name?: string | null;
  readonly phone?: string | null;
  readonly email?: string | null;
  readonly avatar?: string | null;
  readonly createdAt: Date;
  readonly updatedAt?: Date | null;
}

export interface UserCredentials {
  readonly username: string;
  readonly password: string;
}
