import { drizzle } from "drizzle-orm/libsql";
import {
  DATABASE_URL,
  TURSO_CONNECTION_URL,
  TURSO_AUTH_TOKEN,
} from "$app/env/private";

export const db = drizzle({
  connection: {
    url: TURSO_CONNECTION_URL!,
    authToken: TURSO_AUTH_TOKEN!,
  },
});
