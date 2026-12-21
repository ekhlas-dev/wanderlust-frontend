"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { API_URL } from "@/lib/api-client";

export default function NewsletterForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get("email")?.toString().trim() || "";

    if (!email) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      // Public endpoint — no login/JWT needed for a newsletter signup.
      const response = await fetch(`${API_URL}/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) {
        throw new Error(`Subscription failed (${response.status})`);
      }
      form.reset();
      setStatus("success");
      setMessage("Thanks for subscribing! Travel deals are on the way.");
    } catch {
      setStatus("error");
      setMessage("Could not subscribe right now. Please try again.");
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="relative mt-5 max-w-sm">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter email"
          disabled={status === "submitting"}
          className="h-12 rounded-none border-transparent bg-white/10 pr-12 text-white placeholder:text-neutral-400 focus-visible:border-primary focus-visible:ring-primary/50"
        />
        <Button
          type="submit"
          variant="ghost"
          size="icon"
          disabled={status === "submitting"}
          aria-label="Subscribe to newsletter"
          className="absolute right-1 top-1/2 size-10 -translate-y-1/2 rounded-none text-white hover:bg-white/10 hover:text-white [&_svg]:size-5"
        >
          <ArrowUpRight />
        </Button>
      </form>
      {message ? (
        <p
          role={status === "error" ? "alert" : "status"}
          className={`mt-3 max-w-sm text-sm ${
            status === "error" ? "text-red-400" : "text-green-400"
          }`}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
