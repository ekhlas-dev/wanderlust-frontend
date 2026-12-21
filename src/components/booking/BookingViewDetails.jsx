import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Ban,
  CalendarDays,
  Check,
  CircleCheck,
  Clock,
  Hash,
  Mail,
  MapPin,
  Star,
  User,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getSafeDestinationImageSrc } from "@/lib/image-url";

const BOOKING_PERKS = [
  "Free cancellation up to 7 days",
  "Travel insurance included",
  "24/7 customer support",
];

function formatDepartureDate(value) {
  if (!value) {
    return "";
  }

  const dateOnlyMatch = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);

  if (dateOnlyMatch) {
    const date = new Date(
      Date.UTC(
        Number(dateOnlyMatch[1]),
        Number(dateOnlyMatch[2]) - 1,
        Number(dateOnlyMatch[3]),
      ),
    );
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return String(value).slice(0, 10);
  }

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function SummaryRow({ icon: Icon, label, value, mono = false }) {
  if (!value) {
    return null;
  }

  return (
    <div className="flex items-start gap-3 py-3">
      <Icon className="mt-0.5 size-[18px] shrink-0 text-primary" />
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <p
          className={cn(
            "mt-0.5 break-words text-[15px] font-medium text-neutral-900",
            mono && "font-mono text-sm",
          )}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

const BookingViewDetails = ({ booking }) => {
  // New bookings store the destination snapshot in `destinationInfo`;
  // older bookings spread the destination fields at the top level.
  const info = booking?.destinationInfo ?? booking ?? {};

  const title =
    info.name || info.destinationName || "Untitled Destination";
  const imageSrc = getSafeDestinationImageSrc(info.imageUrl || info.image);

  const price = Number(info.price);
  const hasPrice =
    Number.isFinite(price) && info.price !== undefined && info.price !== "";

  const departureDate = formatDepartureDate(
    booking?.departureDate || info.departureDate,
  );

  const bookingId = booking?._id ? String(booking._id) : "";
  const bookingIdShort = bookingId ? bookingId.slice(-8) : "";

  const status = String(booking?.status || "").toLowerCase();
  const isPending = status === "pending";
  const isCancelled = status === "cancelled";
  const StatusIcon = isCancelled ? Ban : isPending ? Clock : CircleCheck;

  const hasRating =
    info.rating !== undefined && info.rating !== null && info.rating !== "";
  const hasReviews =
    info.reviews !== undefined && info.reviews !== null && info.reviews !== "";
  const highlights =
    Array.isArray(info.highlights) && info.highlights.length > 0
      ? info.highlights
      : null;

  const statusBadge = (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium",
        isCancelled
          ? "bg-red-50 text-red-600"
          : isPending
            ? "bg-amber-50 text-amber-600"
            : "bg-green-50 text-green-600",
      )}
    >
      <StatusIcon className="size-4 shrink-0" />
      {isCancelled ? "Cancelled" : isPending ? "Pending" : "Confirmed"}
    </span>
  );

  return (
    <div>
      {/* Back link + status */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/myBookings"
          className="inline-flex items-center gap-2 text-[15px] font-medium text-neutral-600 transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-5" />
          Back to My Bookings
        </Link>
        {statusBadge}
      </div>

      {/* Hero image */}
      <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden ring-1 ring-neutral-200 sm:aspect-[21/9]">
        <Image
          src={imageSrc}
          alt={title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1152px"
          className="object-cover"
        />
      </div>

      <hr className="mt-8 border-neutral-200" />

      {/* Content + booking summary */}
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          {info.country ? (
            <p className="flex items-center gap-2 text-sm font-semibold text-neutral-800">
              <MapPin className="size-[18px] shrink-0" />
              {info.country}
            </p>
          ) : null}

          <h1 className="mt-2 font-serif text-4xl font-normal leading-tight tracking-tight text-neutral-900 sm:text-5xl">
            {title}
          </h1>

          {hasRating || info.duration ? (
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {hasRating ? (
                <p className="flex items-center gap-1.5">
                  <Star
                    className="size-4 text-green-600"
                    fill="currentColor"
                  />
                  <span className="font-semibold text-neutral-900">
                    {info.rating}
                  </span>
                  {hasReviews ? (
                    <span className="text-muted-foreground">
                      ({info.reviews} reviews)
                    </span>
                  ) : null}
                </p>
              ) : null}
              {info.duration ? (
                <p className="flex items-center gap-1.5 text-muted-foreground">
                  <CalendarDays className="size-4 shrink-0" />
                  {info.duration}
                </p>
              ) : null}
            </div>
          ) : null}

          {info.description ? (
            <>
              <h2 className="mt-10 font-serif text-3xl font-normal tracking-tight text-neutral-900">
                Overview
              </h2>
              <p className="mt-3 leading-relaxed text-neutral-700">
                {info.description}
              </p>
            </>
          ) : null}

          {highlights ? (
            <>
              <h2 className="mt-10 font-serif text-3xl font-normal tracking-tight text-neutral-900">
                Highlights
              </h2>
              <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-[15px] text-neutral-700"
                  >
                    <Check className="mt-0.5 size-5 shrink-0 text-green-600" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>

        {/* Booking summary */}
        <aside className="self-start lg:sticky lg:top-28">
          <div className="border border-neutral-200 bg-white p-6">
            <h2 className="font-serif text-2xl font-normal tracking-tight text-neutral-900">
              Booking Summary
            </h2>

            {hasPrice ? (
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">Total price</p>
                <p className="mt-1 text-4xl font-semibold tracking-tight text-primary">
                  ${price.toLocaleString("en-US")}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  per person
                </p>
              </div>
            ) : null}

            <div className="mt-4 divide-y divide-neutral-100 border-y border-neutral-200">
              <SummaryRow
                icon={CalendarDays}
                label="Departure Date"
                value={departureDate}
              />
              <SummaryRow
                icon={Hash}
                label="Booking ID"
                value={bookingIdShort}
                mono
              />
              <SummaryRow
                icon={User}
                label="Traveler"
                value={booking?.userName}
              />
              <SummaryRow
                icon={Mail}
                label="Email"
                value={booking?.email}
              />
            </div>

            {booking?.destinationId ? (
              <Link
                href={`/destinationsDetails/${booking.destinationId}`}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "mt-6 h-11 w-full rounded-none px-5 hover:bg-[#0786a3] hover:text-white",
                )}
              >
                View Destination
              </Link>
            ) : null}

            <ul className="mt-6 space-y-2.5 border-t border-neutral-200 pt-5 text-sm text-muted-foreground">
              {BOOKING_PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BookingViewDetails;
