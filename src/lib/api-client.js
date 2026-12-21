"use client";

import { authClient } from "@/lib/auth-client";

// Strip trailing slashes so `${API_URL}${endpoint}` never produces a
// double slash (the backend host 308-redirects `//path`).
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "").replace(
  /\/+$/,
  "",
);

export const jwtClientFetch = async (endpoint, options = {}) => {
  // 1. Validate API endpoint
  if (!endpoint.startsWith("/") || endpoint.startsWith("//")) {
    throw new Error("Invalid API endpoint");
  }

  if (!API_URL) {
    throw new Error("API URL is not configured");
  }

  // 2. Get JWT token from Better Auth
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error("Unauthorized: JWT token not found");
  }

  // 3. Prepare request headers
  const customHeaders = new Headers(options.headers);

  // 4. Set Content-Type for JSON body
  if (typeof options.body === "string" && !customHeaders.has("Content-Type")) {
    customHeaders.set("Content-Type", "application/json");
  }

  // 5. Attach JWT token
  customHeaders.set("Authorization", `Bearer ${data.token}`);

  // 6. Send request to Express backend
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: customHeaders,
  });

  // 7. Handle API errors
  if (!response.ok) {
    let message = `Request failed (${response.status})`;

    try {
      const body = await response.clone().json();

      if (body?.message) {
        message = body.message;
      }
    } catch {
      // Keep default error message
    }

    throw new Error(message);
  }

  // 8. Return successful response
  return response;
};
