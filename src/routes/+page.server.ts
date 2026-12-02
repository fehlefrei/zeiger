import { db } from "#lib/server/db/index.ts";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
  return {
    shortcuts: await db.query.shortcuts.findMany(),
  };
};
