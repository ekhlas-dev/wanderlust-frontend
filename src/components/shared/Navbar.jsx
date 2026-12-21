"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarDays,
  ChevronDown,
  CircleUserRound,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Add Destinations", href: "/addTravelPackageForm" },
  { label: "My Bookings", href: "/myBookings" },
];

function NavLinkItems({ variant = "desktop", onNavigate }) {
  const pathname = usePathname();

  return (
    <>
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <li key={link.label}>
            <Link
              href={link.href}
              onClick={onNavigate}
              className={
                variant === "desktop"
                  ? cn(
                      "text-sm font-medium whitespace-nowrap transition-colors lg:text-[15px]",
                      isActive
                        ? "text-[#0a9dbc] underline decoration-[#0a9dbc] decoration-2 underline-offset-4"
                        : "text-neutral-900 hover:text-[#0a9dbc]",
                    )
                  : cn(
                      "text-sm font-medium",
                      isActive ? "text-[#0a9dbc]" : "text-neutral-900",
                    )
              }
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </>
  );
}

function NavLinkItemsFallback({ variant = "desktop" }) {
  return (
    <>
      {navLinks.map((link) => (
        <li key={link.label}>
          <span
            className={
              variant === "desktop"
                ? "text-sm font-medium whitespace-nowrap text-neutral-900 lg:text-[15px]"
                : "text-sm font-medium text-neutral-900"
            }
          >
            {link.label}
          </span>
        </li>
      ))}
    </>
  );
}

export default function Navbar() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const userInitial = (user?.name || user?.email || "?").charAt(0).toUpperCase();

  const userAvatar = (
    <span
      aria-hidden="true"
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0a9dbc] text-sm font-semibold text-white"
    >
      {userInitial}
    </span>
  );

  async function handleSignOut() {
    if (isSigningOut) {
      return;
    }

    setIsSigningOut(true);
    try {
      await authClient.signOut();
      router.push("/signin");
      router.refresh();
    } catch {
      // Keep the current session UI when sign out fails.
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <header className="absolute inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav className="relative flex h-14 items-center justify-between bg-white px-4 shadow-sm sm:px-6 lg:grid lg:h-16 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        {/* Left links */}
        <ul className="hidden items-center lg:flex lg:gap-6 xl:gap-8">
          <Suspense fallback={<NavLinkItemsFallback variant="desktop" />}>
            <NavLinkItems variant="desktop" />
          </Suspense>
        </ul>

        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-2xl font-bold tracking-tight whitespace-nowrap text-[#0a9dbc] lg:justify-self-center lg:text-[28px]"
        >
          Wanderlast
        </Link>

        {/* Right links */}
        <div className="hidden items-center lg:flex lg:gap-6 lg:justify-self-end xl:gap-8">
          {isPending ? (
            <span
              aria-hidden="true"
              className="h-8 w-28 animate-pulse rounded-full bg-neutral-100"
            />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    className="flex items-center gap-1.5 text-sm font-medium whitespace-nowrap text-neutral-900 transition-colors hover:text-[#0a9dbc]"
                  />
                }
              >
                {userAvatar}
                <span className="max-w-28 truncate">
                  {user.name || user.email}
                </span>
                <ChevronDown className="size-4" />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="w-56 rounded-none bg-white p-1.5 shadow-lg ring-1 ring-neutral-200"
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="px-2 py-1.5">
                    <p className="truncate text-sm font-medium text-neutral-900">
                      {user.name || user.email}
                    </p>
                    <p className="truncate text-xs font-normal text-neutral-500">
                      {user.email}
                    </p>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                  <DropdownMenuItem render={<Link href="/profile" />}>
                    <CircleUserRound />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<Link href="/myBookings" />}>
                    <CalendarDays />
                    My Bookings
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  variant="destructive"
                  disabled={isSigningOut}
                  onClick={handleSignOut}
                >
                  <LogOut />
                  {isSigningOut ? "Signing out..." : "Logout"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                href="/profile"
                className="flex items-center gap-1.5 text-sm font-medium whitespace-nowrap text-neutral-900 transition-colors hover:text-[#0a9dbc] lg:text-[15px]"
              >
                <CircleUserRound className="size-4" />
                Profile
              </Link>
              <Link
                href="/signin"
                className="text-sm font-medium whitespace-nowrap text-neutral-900 transition-colors hover:text-[#0a9dbc] lg:text-[15px]"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="text-sm font-medium whitespace-nowrap text-neutral-900 transition-colors hover:text-[#0a9dbc] lg:text-[15px]"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          className="text-neutral-900 lg:hidden"
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="bg-white px-6 py-4 shadow-sm lg:hidden"
        >
          <ul className="flex flex-col gap-4">
            <Suspense fallback={<NavLinkItemsFallback variant="mobile" />}>
              <NavLinkItems
                variant="mobile"
                onNavigate={() => setMobileOpen(false)}
              />
            </Suspense>

            {isPending ? null : user ? (
              <>
                <li className="border-t border-neutral-200 pt-4">
                  <div className="flex items-center gap-3">
                    {userAvatar}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-neutral-900">
                        {user.name || user.email}
                      </p>
                      <p className="truncate text-xs text-neutral-500">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </li>
                <li>
                  <button
                    type="button"
                    disabled={isSigningOut}
                    onClick={() => {
                      setMobileOpen(false);
                      handleSignOut();
                    }}
                    className="flex items-center gap-1.5 text-sm font-medium text-red-600 transition-colors hover:text-red-500 disabled:opacity-50"
                  >
                    <LogOut className="size-4" />
                    {isSigningOut ? "Signing out..." : "Logout"}
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="border-t border-neutral-200 pt-4">
                  <Link
                    href="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-1.5 text-sm font-medium text-neutral-900"
                  >
                    <CircleUserRound className="size-4" /> Profile
                  </Link>
                </li>
                <li>
                  <Link
                    href="/signin"
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-medium text-neutral-900"
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-medium text-neutral-900"
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
