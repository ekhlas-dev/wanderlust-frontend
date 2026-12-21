import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "My Bookings", href: "/myBookings" },
  { label: "My Profile", href: "/profile" },
];

const supportLinks = [
  { label: "Help Center", href: "/help" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

// Brand icons are no longer shipped with lucide-react, so they are inline SVGs.
function XIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.16h4.52V23H.24zM8.34 8.16h4.33v2.03h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.92V23h-4.52v-7.23c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.81V23H8.34z" />
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

const socialLinks = [
  { label: "X (formerly Twitter)", Icon: XIcon, href: "https://x.com" },
  {
    label: "LinkedIn",
    Icon: LinkedInIcon,
    href: "https://www.linkedin.com",
  },
  {
    label: "Instagram",
    Icon: InstagramIcon,
    href: "https://www.instagram.com",
  },
];

const columnHeadingClass = "font-serif text-base tracking-wide text-white";
const columnLinkClass =
  "text-[15px] text-neutral-400 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-[#0c0b0b] text-white">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 lg:pt-24">
        {/* Brand */}
        <p className="font-serif text-6xl font-bold leading-none tracking-tight sm:text-7xl lg:text-[92px]">
          Wanderlast
        </p>
        <p className="mt-4 text-lg text-neutral-400">
          Your gateway to extraordinary travel experiences around the world.
        </p>

        {/* Link columns */}
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Newsletter */}
          <div>
            <h3 className={columnHeadingClass}>NEWSLETTER</h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-400">
              Subscribe for exclusive travel deals and inspiration.
            </p>
            <NewsletterForm />
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h3 className={columnHeadingClass}>QUICK LINKS</h3>
            <ul className="mt-5 space-y-3.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={columnLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Support">
            <h3 className={columnHeadingClass}>SUPPORT</h3>
            <ul className="mt-5 space-y-3.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={columnLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className={columnHeadingClass}>CONTACT US</h3>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a href="tel:+17869011622" className={columnLinkClass}>
                  786 901 1622
                </a>
              </li>
              <li>
                <a href="mailto:info@wandarland.com" className={columnLinkClass}>
                  info@wandarland.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-white/10 py-7 sm:flex-row sm:items-center lg:mt-20">
          <p className="text-sm text-neutral-400">
            © 2026 Wanderlast. All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            {socialLinks.map(({ label, Icon, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="block text-white transition-colors hover:text-primary"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
