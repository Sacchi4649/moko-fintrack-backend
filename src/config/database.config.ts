export const DATABASE_CONFIG = {
  // Current ORM being used
  current: "prisma" as const,

  // Available ORMs
  available: ["prisma", "typeorm", "sequelize"] as const,

  // ORM-specific configurations
  prisma: {
    enabled: true,
    logQueries: process.env.PRISMA_LOG_QUERY_ENABLED === "true",
  },

  typeorm: {
    enabled: false,
    // Add TypeORM specific config here
  },

  sequelize: {
    enabled: false,
    // Add Sequelize specific config here
  },
} as const;

export type DatabaseType = (typeof DATABASE_CONFIG.available)[number];
