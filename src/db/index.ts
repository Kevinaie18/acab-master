import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "./schema";

// Vérification des variables d'environnement
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required. Set it in your environment variables.");
}

const client = createClient({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
});

export const db = drizzle(client, { schema });

export * from "./schema";
