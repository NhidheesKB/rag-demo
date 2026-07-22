
import { Mastra } from '@mastra/core/mastra';
import { LibSQLStore } from '@mastra/libsql';
import { MastraCompositeStore } from '@mastra/core/storage';
import { fileProcess } from './workflows/fileProcess-workflow';

export const mastra = new Mastra({
  workflows: { fileProcess },
  storage: new MastraCompositeStore({
    id: 'composite-storage',
    // default: new LibSQLStore({
    //   id: "mastra-storage",
    //   // Uses a hosted database when deployed (mastra env db create --kind turso),
    //   // and a local file during development.
    //   url: process.env.TURSO_DATABASE_URL ?? "file:./mastra.db",
    //   authToken: process.env.TURSO_AUTH_TOKEN,
    // })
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
