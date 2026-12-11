import { db } from '#lib/server/db/index.ts';
import { zeiger } from '#lib/server/db/schema.ts';
import { eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';
import { error, redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
	const zeig = await db.select().from(zeiger).where(eq(zeiger.short, params.slug)).get();

	if (!zeig || !zeig.url) {
		return error(404, `No zeiger found for '${params.slug}'`);
	}

	return redirect(307, zeig.url, { external: true });
};
