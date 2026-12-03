import { sql } from 'drizzle-orm';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { createInsertSchema } from 'drizzle-orm/valibot';

export const zeiger = sqliteTable('zeiger', {
	id: text('id')
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	short: text('short').$defaultFn(() => crypto.randomUUID()),
	title: text('title').notNull(),
	url: text('url'),
	tags: text('tags', { mode: 'json' }).default(sql`(json_array())`),
	public: integer('public', { mode: 'boolean' })
});

export const zeigerInsertSchema = createInsertSchema(zeiger);

export type InsertZeiger = typeof zeiger.$inferInsert;
export type SelectZeiger = typeof zeiger.$inferSelect;

export * from './auth.schema';
