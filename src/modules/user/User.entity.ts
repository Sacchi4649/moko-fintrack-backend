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
