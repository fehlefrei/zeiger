import { db } from '#lib/server/db/index.ts';
import { zeiger } from '#lib/server/db/schema.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	return {
		zeiger: await db.select().from(zeiger)
	};
};
