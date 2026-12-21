import "server-only";

import { auth } from "@/lib/auth";
import { headers as getHeaders } from "next/headers";

// Strip trailing slashes so `${API_URL}${endpoint}` never produces a
// double slash (the backend host 308-redirects `//path`).
const API_URL = (process.env.API_URL || "").replace(/\/+$/, "");

export const jwtServerFetch = async (endpoint, options = {}) => {
  // 1. Validate endpoint
  if (!endpoint.startsWith("/") || endpoint.startsWith("//")) {
    throw new Error("Invalid API endpoint");
  }

  if (!API_URL) {
    throw new Error("API URL is not configured");
  }

  // 2. Get request headers from Next.js
  const requestHeaders = await getHeaders();

  // 3. Get JWT token from Better Auth
  const { token } = await auth.api.getToken({
    headers: requestHeaders,
  });

  if (!token) {
    throw new Error("Unauthorized: JWT token not found");
  }

  // 4. Prepare custom headers
  const customHeaders = new Headers(options.headers);

  // 5. Set JSON Content-Type
  if (typeof options.body === "string" && !customHeaders.has("Content-Type")) {
    customHeaders.set("Content-Type", "application/json");
  }

  // 6. Attach JWT token
  customHeaders.set("Authorization", `Bearer ${token}`);

  // 7. Send request to Express backend
  return fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: customHeaders,
    cache: "no-store",
  });
};
