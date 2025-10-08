/**
 * Base UseCase interface with generic types
 * @template TResult - The return type of the use case
 * @template TParams - The parameter type of the use case
 */
export interface UseCase<TResult, TParams> {
  /**
   * Execute the use case with given parameters
   * @param params - Parameters needed for the use case execution
   * @returns Promise of the result
   */
  call(params: TParams): Promise<TResult>;
}

/**
 * Type for use cases that don't require parameters
 */
export type NoParams = null;

/**
 * Helper function to create NoParams
 * @returns null as NoParams
 */
export const NoParams = (): NoParams => null;
