import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How do I book a destination?",
    a: "Open Destinations, choose a package, select your departure date, and click Book Now. You need to be logged in to complete a booking.",
  },
  {
    q: "How do I cancel a booking?",
    a: "Go to My Bookings, click Cancel on the booking, and confirm. The booking will be marked as cancelled.",
  },
  {
    q: "Can I edit a destination?",
    a: "Yes. On a destination details page, use the Edit button to update its details, or Delete to remove it.",
  },
  {
    q: "How do I contact support?",
    a: "Call us at 786 901 1622 or email info@wandarland.com and we will get back to you as soon as we can.",
  },
];

export default function HelpPage() {
  return (
    <section className="bg-stone-50 px-5 pb-20 pt-32 sm:px-8 lg:pb-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl font-normal tracking-tight text-neutral-900 sm:text-5xl">
          Help Center
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Answers to common questions about Wanderlast.
        </p>

        <div className="mt-8 space-y-4">
          {faqs.map((faq) => (
            <article
              key={faq.q}
              className="border border-neutral-200 bg-white p-6"
            >
              <h2 className="font-medium text-neutral-900">{faq.q}</h2>
              <p className="mt-2 leading-relaxed text-neutral-700">{faq.a}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/destinations"
            className={cn(buttonVariants(), "h-11 rounded-none px-5")}
          >
            Browse Destinations
          </Link>
          <a
            href="mailto:info@wandarland.com"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 rounded-none px-5",
            )}
          >
            Email Support
          </a>
        </div>
      </div>
    </section>
  );
}
