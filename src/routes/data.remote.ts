import * as v from 'valibot';
import { form } from '$app/server';
import { zeiger } from '#lib/server/db/schema.ts';
import { db } from '#lib/server/db/index.ts';

const zeigerFormSchema = v.object({
	title: v.pipe(v.string(), v.nonEmpty()),
	short: v.optional(v.string()),
	url: v.optional(v.string()),
	tags: v.optional(v.array(v.string()), []),
	public: v.optional(v.boolean(), false)
});

export const createZeiger = form(zeigerFormSchema, async (data) => {
	await db.insert(zeiger).values(data);
});
