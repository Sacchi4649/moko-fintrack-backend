export interface IDatabaseClient {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  isConnected(): boolean;
}

export interface ITransactionClient {
  commit(): Promise<void>;
  rollback(): Promise<void>;
}

export interface IQueryClient {
  findFirst<T>(args: any): Promise<T | null>;
  findMany<T>(args: any): Promise<T[]>;
  findUnique<T>(args: any): Promise<T | null>;
  create<T>(args: any): Promise<T>;
  update<T>(args: any): Promise<T>;
  delete<T>(args: any): Promise<T>;
  count(args: any): Promise<number>;
  aggregate(args: any): Promise<any>;
}

export interface IDatabaseTransaction {
  begin(): Promise<ITransactionClient>;
  execute<T>(callback: (tx: ITransactionClient) => Promise<T>): Promise<T>;
}
