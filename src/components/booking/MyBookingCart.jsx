import Image from "next/image";
import {
  Ban,
  CalendarDays,
  CircleCheck,
  Clock,
  Eye,
  MapPin,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import BookingCancelBtn from "./BookingCancelBtn";
import { getSafeDestinationImageSrc } from "@/lib/image-url";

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

const MyBookingCart = ({ booking }) => {
  // New bookings store the destination snapshot in `destinationInfo`;
  // older bookings spread the destination fields at the top level.
  const info = booking?.destinationInfo ?? booking ?? {};

  const title = info.name || info.destinationName || "Untitled Destination";
  const imageSrc = getSafeDestinationImageSrc(info.imageUrl || info.image);

  const price = Number(info.price);
  const hasPrice =
    Number.isFinite(price) && info.price !== undefined && info.price !== "";

  const departureDate = formatDepartureDate(
    booking?.departureDate || info.departureDate,
  );

  const bookingId = booking?._id ? String(booking._id).slice(-8) : "";

  const status = String(booking?.status || "").toLowerCase();
  const isPending = status === "pending";
  const isCancelled = status === "cancelled";
  const StatusIcon = isCancelled ? Ban : isPending ? Clock : CircleCheck;

  return (
    <article className="flex flex-col gap-5 rounded-none bg-white p-4 ring-1 ring-neutral-200 sm:flex-row sm:p-5">
      {/* Destination image */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:min-h-56 sm:w-[38%]">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, 40vw"
          className="object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex min-w-0 flex-1 flex-col">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-sm font-medium",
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

        <h2 className="mt-3 font-serif text-3xl font-normal leading-tight tracking-tight text-neutral-900">
          {title}
        </h2>

        <div className="mt-3 space-y-2 text-[15px] text-muted-foreground">
          {departureDate ? (
            <p className="flex items-center gap-2">
              <CalendarDays className="size-[18px] shrink-0" />
              Departure: {departureDate}
            </p>
          ) : null}
          {bookingId ? (
            <p className="flex items-center gap-2">
              <MapPin className="size-[18px] shrink-0" />
              Booking ID: {bookingId}
            </p>
          ) : null}
        </div>

        {/* Price + actions */}
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 sm:mt-auto sm:pt-8">
          {hasPrice ? (
            <p className="text-3xl font-semibold text-primary">
              ${price.toLocaleString("en-US")}
            </p>
          ) : (
            <span />
          )}

          <div className="flex gap-3">
            <BookingCancelBtn booking={booking} />
            <Link
              href={`/my-bookingDetails/${booking._id}`}
              className={cn(
                buttonVariants(),
                "h-11 rounded-none px-5 text-white hover:bg-[#0786a3]",
              )}
            >
              <Eye />
              View
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default MyBookingCart;
