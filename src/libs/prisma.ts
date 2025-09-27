import { DatabaseFactory } from "./database/DatabaseFactory";

// Initialize and export Prisma client using the new architecture
const prisma = DatabaseFactory.getInstance("prisma");

// Connect to database
prisma.connect().catch(console.error);

export default prisma;
