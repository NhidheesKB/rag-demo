import { Mastra } from "@mastra/core/mastra";
import { fileProcess } from "./workflows/fileProcess-workflow";
import { ragAgent } from "./agents/rag-agent";
import { PostgresStore } from "@mastra/pg";
import { MastraCompositeStore } from "@mastra/core/storage";

export const mastra = new Mastra({
  workflows: { fileProcess },
  agents: { ragAgent },
  storage: new MastraCompositeStore({
    id: "composite-storage",
    default: new PostgresStore({
      id: "pg-store",
      user: process.env.DB_USER!,
      password: process.env.DB_PASSWORD!,
      port: Number(process.env.DB_PORT),
      database: process.env.DB_DATABASE!,
      host: process.env.DB_HOST!,
      ssl: {
        rejectUnauthorized: false,
      },
      max: 10,
    }),
  }),
  // observability: new Observability({
  //   configs: {
  //     default: {
  //       serviceName: 'mastra',
  //       exporters: [
  //         new MastraStorageExporter(), // Persists observability events to Mastra Storage
  //         new MastraPlatformExporter(), // Sends observability events to Mastra Platform (if MASTRA_PLATFORM_ACCESS_TOKEN is set)
  //       ],
  //       spanOutputProcessors: [
  //         new SensitiveDataFilter(), // Redacts sensitive data like passwords, tokens, keys
  //       ],
  //     },
  //   },
  // }),
});
