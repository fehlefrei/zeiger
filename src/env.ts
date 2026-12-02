import { defineEnvVars } from "@sveltejs/kit/env";

// TODO:
// @migration-task Review dynamic environment variables. They accept missing values (`undefined`), add stricter validation where a value is required.
export const variables = defineEnvVars({
  ORIGIN: { schema: (input) => input },
  BETTER_AUTH_SECRET: { schema: (input) => input },
  TURSO_CONNECTION_URL: { schema: (input) => input },
  TURSO_AUTH_TOKEN: { schema: (input) => input },
});
