import { drizzle } from 'drizzle-orm/libsql';
import { authRelations } from './auth.schema';
import { TURSO_CONNECTION_URL, TURSO_AUTH_TOKEN } from '$app/env/private';

export const db = drizzle({
	relations: authRelations,
	connection: {
		url: TURSO_CONNECTION_URL!,
		authToken: TURSO_AUTH_TOKEN!
	}
});
