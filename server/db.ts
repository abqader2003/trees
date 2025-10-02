import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { users, persons } from "@shared/schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

const queryClient = postgres(process.env.DATABASE_URL);
export const db = drizzle(queryClient, { schema: { users, persons } });
