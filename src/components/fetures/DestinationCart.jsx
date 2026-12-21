import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { getSafeDestinationImageSrc } from "@/lib/image-url";

const DestinationCart = ({ destination }) => {
  const title =
    destination.name || destination.destinationName || "Untitled Destination";
  const imageSrc = getSafeDestinationImageSrc(
    destination.imageUrl || destination.image,
  );

  const rating = destination.rating ?? 4.5;
  const price = Number(destination.price);
  const hasPrice =
    Number.isFinite(price) &&
    destination.price !== undefined &&
    destination.price !== "";

  return (
    <Card className="gap-4 overflow-visible rounded-none border-0 bg-transparent p-0 shadow-none ring-0">
      {/* Destination image with rating badge */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
          className="object-cover"
        />
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 bg-white/85 px-3 py-1.5 text-sm font-medium text-neutral-900 backdrop-blur-sm">
          {rating}
          <Star className="size-4" fill="currentColor" />
        </span>
      </div>

      {/* Details */}
      <div>
        {destination.country ? (
          <p className="flex items-center gap-2 text-[15px] font-medium text-neutral-700">
            <MapPin className="size-[18px] shrink-0" />
            {destination.country}
          </p>
        ) : null}

        <div className="mt-2 flex items-baseline justify-between gap-3">
          <h2 className="min-w-0 font-serif text-2xl font-normal tracking-tight text-neutral-900">
            {title}
          </h2>
          {hasPrice ? (
            <p className="shrink-0 whitespace-nowrap">
              <span className="font-serif text-2xl font-normal text-neutral-900">
                ${price.toLocaleString("en-US")}
              </span>{" "}
              <span className="text-sm font-normal text-muted-foreground">
                /Person
              </span>
            </p>
          ) : null}
        </div>

        {destination.duration ? (
          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="size-4 shrink-0" />
            {destination.duration}
          </p>
        ) : null}

        <Link
          href={`/destinationsDetails/${destination._id}`}
          aria-label={`Book now: ${title}`}
          className={cn(
            buttonVariants({ variant: "link" }),
            "mt-4 h-auto gap-1.5 p-0 text-sm font-semibold uppercase tracking-wide text-primary underline underline-offset-4 hover:text-[#0786a3]",
          )}
        >
          Book Now
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </Card>
  );
};

export default DestinationCart;
