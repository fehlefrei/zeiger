import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const shortcuts = sqliteTable("shortcuts", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  short: text("short").$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  url: text("url"),
  tags: text("tags", { mode: "json" }).default(sql`(json_array())`),
  public: integer("public", { mode: "boolean" }),
});

export * from "./auth.schema";
