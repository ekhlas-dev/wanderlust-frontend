import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";
export const authClient = createAuthClient({
  // No baseURL: auth routes live on this same Next.js origin.
  // (BETTER_AUTH_URL is not NEXT_PUBLIC_*, so the browser cannot read it.)
  plugins: [jwtClient()],
});

// export const { signIn, signUp, useSession } = createAuthClient()
