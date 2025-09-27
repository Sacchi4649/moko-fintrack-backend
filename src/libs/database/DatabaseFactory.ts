import { IDatabaseClient } from "./IDatabaseClient";
import { PrismaClient } from "./prisma/PrismaClient";

export type DatabaseType = "prisma" | "typeorm" | "sequelize";

export class DatabaseFactory {
  private static instances: Map<DatabaseType, IDatabaseClient> = new Map();

  static create(type: DatabaseType): IDatabaseClient {
    if (this.instances.has(type)) {
      return this.instances.get(type)!;
    }

    let client: IDatabaseClient;

    switch (type) {
      case "prisma":
        client = new PrismaClient();
        break;
      case "typeorm":
        // TODO: Implement TypeORM client
        throw new Error("TypeORM client not implemented yet");
      case "sequelize":
        // TODO: Implement Sequelize client
        throw new Error("Sequelize client not implemented yet");
      default:
        throw new Error(`Unsupported database type: ${type}`);
    }

    this.instances.set(type, client);
    return client;
  }

  static getInstance(type: DatabaseType): IDatabaseClient {
    const instance = this.instances.get(type);
    if (!instance) {
      return this.create(type);
    }
    return instance;
  }

  static async connect(type: DatabaseType): Promise<void> {
    const client = this.getInstance(type);
    await client.connect();
  }

  static async disconnect(type: DatabaseType): Promise<void> {
    const client = this.instances.get(type);
    if (client) {
      await client.disconnect();
      this.instances.delete(type);
    }
  }
}
