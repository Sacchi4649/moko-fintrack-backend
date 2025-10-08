/**
 * Generic Mapper Interface
 * Converts between Domain Entities and Raw Data (from database/API)
 *
 * T = Domain Entity
 * R = Raw Data (Prisma model, TypeORM entity, API response, etc.)
 */
export interface IMapper<T, R> {
  /**
   * Convert raw data to domain entity
   */
  toDomain(raw: R): T;

  /**
   * Convert domain entity to raw data
   */
  toRaw(domain: T): R;

  /**
   * Convert partial domain entity to partial raw data
   */
  toRawPartial(domain: Partial<T>): Partial<R>;

  /**
   * Convert array of raw data to array of domain entities
   */
  toDomainArray(rawArray: R[]): T[];
}

/**
 * Abstract Base Mapper
 * Provides common functionality for all mappers
 */
export abstract class BaseMapper<T, R> implements IMapper<T, R> {
  abstract toDomain(raw: R): T;
  abstract toRaw(domain: T): R;
  abstract toRawPartial(domain: Partial<T>): Partial<R>;

  toDomainArray(rawArray: R[]): T[] {
    return rawArray.map((raw) => this.toDomain(raw));
  }
}
