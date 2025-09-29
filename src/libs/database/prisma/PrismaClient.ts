import { PrismaClient as PrismaClientType, Prisma } from "@prisma/client";
import {
  IDatabaseClient,
  IQueryClient,
  IDatabaseTransaction,
  ITransactionClient,
} from "../IDatabaseClient";

export class PrismaClient
  implements IDatabaseClient, IQueryClient, IDatabaseTransaction
{
  private client: PrismaClientType;
  private isConnectedFlag: boolean = false;

  constructor() {
    const isProduction = process.env.APP_ENV === "production";
    const logPrismaQueryEnabled =
      process.env.PRISMA_LOG_QUERY_ENABLED === "true";

    this.client = new PrismaClientType({
      log: isProduction ? [] : [{ level: "query", emit: "event" }],
    });

    if (!isProduction && logPrismaQueryEnabled) {
      this.client.$on("query", (e: Prisma.QueryEvent) => {
        console.log(`\n[PRISMA QUERY LOG]`);
        console.log("Query\t\t:", e.query);
        console.log("Params\t\t:", e.params);
        console.log("Duration\t:", e.duration);
        console.log("-------------------------");
      });
    }
  }

  async connect(): Promise<void> {
    await this.client.$connect();
    this.isConnectedFlag = true;
  }

  async disconnect(): Promise<void> {
    await this.client.$disconnect();
    this.isConnectedFlag = false;
  }

  isConnected(): boolean {
    return this.isConnectedFlag;
  }

  // Query methods
  async findFirst<T>(args: any): Promise<T | null> {
    return this.client[args.model].findFirst(args) as Promise<T | null>;
  }

  async findMany<T>(args: any): Promise<T[]> {
    return this.client[args.model].findMany(args) as Promise<T[]>;
  }

  async findUnique<T>(args: any): Promise<T | null> {
    return this.client[args.model].findUnique(args) as Promise<T | null>;
  }

  async create<T>(args: any): Promise<T> {
    return this.client[args.model].create(args) as Promise<T>;
  }

  async update<T>(args: any): Promise<T> {
    return this.client[args.model].update(args) as Promise<T>;
  }

  async delete<T>(args: any): Promise<T> {
    return this.client[args.model].delete(args) as Promise<T>;
  }

  async count(args: any): Promise<number> {
    return this.client[args.model].count(args);
  }

  async aggregate(args: any): Promise<any> {
    return this.client[args.model].aggregate(args);
  }

  // Transaction methods
  async begin(): Promise<ITransactionClient> {
    const transaction = await this.client.$transaction(async (tx: any) => {
      return tx;
    });
    return {
      commit: async () => {
        // Prisma transactions auto-commit
      },
      rollback: async () => {
        // Prisma transactions auto-rollback on error
      },
    };
  }

  async execute<T>(
    callback: (tx: ITransactionClient) => Promise<T>
  ): Promise<T> {
    return this.client.$transaction(async (tx: any) => {
      const transactionClient: ITransactionClient = {
        commit: async () => {},
        rollback: async () => {},
      };
      return callback(transactionClient);
    });
  }

  // Direct access to Prisma client for complex queries
  getClient(): PrismaClientType {
    return this.client;
  }
}
