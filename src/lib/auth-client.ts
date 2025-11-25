import { createClient } from "better-auth/client";

export const authClient = createClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL!,
});
