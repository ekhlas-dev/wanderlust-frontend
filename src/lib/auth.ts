import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("practice-wanderlust-server");

const authBaseUrl = process.env.BETTER_AUTH_URL?.replace(/\/+$/, "") || "";

// In production the canonical origin must come from the environment:
// silently falling back to localhost would break trusted-origin checks and
// make the JWT issuer/audience point at the wrong origin.
if (!authBaseUrl && process.env.NODE_ENV === "production") {
  throw new Error("BETTER_AUTH_URL must be set in production");
}

const baseURL = authBaseUrl || "http://localhost:3000";

// Explicit trusted origins: the canonical origin, this deployment's own
// Vercel URL (preview deployments), and localhost outside production.
const trustedOrigins = Array.from(
  new Set([
    baseURL,
    ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
    ...(process.env.NODE_ENV !== "production"
      ? ["http://localhost:3000"]
      : []),
  ]),
);

export const auth = betterAuth({
  baseURL,
  trustedOrigins,
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    jwt({
      jwt: {
        // Must match the issuer/audience Express passes to jwtVerify().
        issuer: baseURL,
        audience: baseURL,
      },
    }),
  ],
  session: {
    cookieCache: {
      strategy: "jwt",
      enabled: true,
      maxAge: 7 * 24 * 60 * 60,
    },
  },

  database: mongodbAdapter(db, {
    client,
  }),
});
