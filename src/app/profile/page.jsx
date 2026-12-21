import { Suspense } from "react";
import { headers } from "next/headers";
import Link from "next/link";
import { CalendarDays, Mail, User } from "lucide-react";

import { auth } from "@/lib/auth";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isSafeHttpsImageUrl } from "@/lib/image-url";

async function ProfileContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return (
      <>
        <p className="mt-6 border border-neutral-200 bg-white px-6 py-12 text-center text-muted-foreground">
          Please login first to view your profile.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/signin"
            className={cn(buttonVariants(), "h-11 rounded-none px-6")}
          >
            Login
          </Link>
        </div>
      </>
    );
  }

  const user = session.user;
  const displayName = user.name || user.email || "Traveler";
  const initial = displayName.charAt(0).toUpperCase();
  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <div className="mt-8 border border-neutral-200 bg-white p-6 sm:p-8">
      <div className="flex items-center gap-4">
        {isSafeHttpsImageUrl(user.image) ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.image}
            alt={displayName}
            className="size-16 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#0a9dbc] text-2xl font-semibold text-white"
          >
            {initial}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-xl font-medium text-neutral-900">
            {displayName}
          </p>
          {memberSince ? (
            <p className="text-sm text-muted-foreground">
              Member since {memberSince}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 space-y-3 border-t border-neutral-200 pt-6 text-[15px] text-neutral-700">
        <p className="flex items-center gap-2">
          <User className="size-[18px] shrink-0 text-primary" />
          {user.name || "—"}
        </p>
        <p className="flex items-center gap-2">
          <Mail className="size-[18px] shrink-0 text-primary" />
          {user.email}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/myBookings"
          className={cn(buttonVariants(), "h-11 rounded-none px-5")}
        >
          <CalendarDays />
          My Bookings
        </Link>
        <Link
          href="/destinations"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-11 rounded-none px-5",
          )}
        >
          Explore Destinations
        </Link>
      </div>
    </div>
  );
}

function ProfileFallback() {
  return (
    <div aria-hidden="true" className="mt-8 animate-pulse">
      <div className="border border-neutral-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <div className="size-16 shrink-0 rounded-full bg-neutral-200" />
          <div className="space-y-2">
            <div className="h-5 w-40 bg-neutral-200" />
            <div className="h-4 w-28 bg-neutral-200" />
          </div>
        </div>
        <div className="mt-6 space-y-3 border-t border-neutral-200 pt-6">
          <div className="h-4 w-52 bg-neutral-200" />
          <div className="h-4 w-64 bg-neutral-200" />
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <section className="bg-stone-50 px-5 pb-20 pt-32 sm:px-8 lg:pb-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl font-normal tracking-tight text-neutral-900 sm:text-5xl">
          My Profile
        </h1>

        <Suspense fallback={<ProfileFallback />}>
          <ProfileContent />
        </Suspense>
      </div>
    </section>
  );
}
