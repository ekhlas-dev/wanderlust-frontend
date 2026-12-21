import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Check, MapPin, Star } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import EditDestinationButton from "./EditDestinationButton";
import DeleteDestinationButton from "./DeleteDestinationButton";
import BookingCart from "../booking/BookingCart";
import { getSafeDestinationImageSrc } from "@/lib/image-url";

const DEFAULT_HIGHLIGHTS = [
  "Luxury beachfront accommodation",
  "Traditional Balinese spa treatment",
  "Sunrise trek to Mount Batur",
  "Visit Uluwatu Temple at sunset",
  "Private beach dinner experience",
];

const DestinationDetailsCart = ({ destination }) => {
  const title =
    destination.name || destination.destinationName || "Untitled Destination";
  const imageSrc = getSafeDestinationImageSrc(
    destination.imageUrl || destination.image,
  );

  const rating = destination.rating ?? 4.9;
  const reviews = destination.reviews ?? 234;
  const highlights =
    Array.isArray(destination.highlights) && destination.highlights.length > 0
      ? destination.highlights
      : DEFAULT_HIGHLIGHTS;
  const price = Number(destination.price);
  const hasPrice =
    Number.isFinite(price) &&
    destination.price !== undefined &&
    destination.price !== "";

  return (
    <div>
      <h1></h1>
      {/* Back link + actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/destinations"
          className="inline-flex items-center gap-2 text-[15px] font-medium text-neutral-600 transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-5" />
          Back to Destinations
        </Link>
        <div className="flex gap-3">
          <EditDestinationButton
            destination={destination}
          ></EditDestinationButton>
          <DeleteDestinationButton
            destination={destination}
          ></DeleteDestinationButton>
        </div>
      </div>

      {/* Hero image */}
      <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden sm:aspect-[21/9]">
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

      {/* Content + booking card: on mobile the card sits right after the
          title block; on desktop it moves to the sticky right column. */}
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          {destination.country ? (
            <p className="flex items-center gap-2 text-sm font-semibold text-neutral-800">
              <MapPin className="size-[18px] shrink-0" />
              {destination.country}
            </p>
          ) : null}

          <h1 className="mt-2 font-serif text-4xl font-normal leading-tight tracking-tight text-neutral-900 sm:text-5xl">
            {title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <p className="flex items-center gap-1.5">
              <Star className="size-4 text-green-600" fill="currentColor" />
              <span className="font-semibold text-neutral-900">{rating}</span>
              <span className="text-muted-foreground">({reviews} reviews)</span>
            </p>
            {destination.duration ? (
              <p className="flex items-center gap-1.5 text-muted-foreground">
                <CalendarDays className="size-4 shrink-0" />
                {destination.duration}
              </p>
            ) : null}
          </div>
        </div>

        {/* Booking card */}
        <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <BookingCart destination={destination}></BookingCart>
        </div>

        <div>
          {destination.description ? (
            <>
              <h2 className="font-serif text-3xl font-normal tracking-tight text-neutral-900 lg:mt-2">
                Overview
              </h2>
              <p className="mt-3 leading-relaxed text-neutral-700">
                {destination.description}
              </p>
            </>
          ) : null}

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
        </div>
      </div>

      {/* Mobile sticky book bar: jumps to the booking card above. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white px-4 py-3 lg:hidden">
        <div className="flex items-center gap-3">
          {hasPrice ? (
            <p className="min-w-0 text-lg font-semibold text-primary">
              ${price.toLocaleString("en-US")}
              <span className="block text-xs font-normal text-muted-foreground">
                per person
              </span>
            </p>
          ) : null}
          <Link
            href="#booking"
            className={cn(
              buttonVariants(),
              "h-11 flex-1 rounded-none text-base hover:bg-[#0786a3]",
            )}
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetailsCart;
