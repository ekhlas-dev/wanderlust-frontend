"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import DestinationCart from "@/components/fetures/DestinationCart";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function FetureDestinationCarousel({ destinations }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("next");

  const total = destinations.length;

  const goNext = () => {
    setDirection("next");
    setIndex((current) => (current + 1) % total);
  };

  const goPrev = () => {
    setDirection("prev");
    setIndex((current) => (current - 1 + total) % total);
  };

  // Rotate the list so the current destination always leads, matching the
  // pattern used in Testimonials. The track is wider than the viewport
  // (slide basis < 50% on desktop), so the next card peeks in from the right.
  const ordered = [
    ...destinations.slice(index),
    ...destinations.slice(0, index),
  ];

  const header = (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <h2
          id="featured-destinations"
          className="text-4xl font-normal tracking-tight text-neutral-900 sm:text-5xl lg:text-[56px] lg:leading-[1.08]"
        >
          Featured Destinations
        </h2>
        <p className="mt-3 text-base text-neutral-500">
          Handpicked travel experiences for the adventure seekers
        </p>
      </div>
      <Link
        href="/destinations"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "h-auto gap-8 rounded-none border-primary px-6 py-3.5 text-sm font-medium uppercase tracking-wide text-primary hover:bg-primary hover:text-primary-foreground",
        )}
      >
        All Destinations
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );

  if (total === 0) {
    return (
      <section
        aria-labelledby="featured-destinations"
        className="bg-white px-5 py-16 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          {header}
          <p className="mt-10 border border-neutral-200 bg-white px-6 py-12 text-center text-muted-foreground lg:mt-14">
            No featured destinations available yet.
          </p>
        </div>
      </section>
    );
  }

  const progress = ((index + 1) / total) * 100;

  return (
    <section
      aria-labelledby="featured-destinations"
      className="bg-white px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {header}

        {/* Cards track: slide/fade animation replays on every index change */}
        <div
          className="mt-10 overflow-hidden lg:mt-14"
          aria-roledescription="carousel"
          aria-label="Featured destinations"
        >
          <div
            key={index}
            className={cn(
              "flex gap-6 animate-in fade-in duration-300",
              direction === "prev"
                ? "slide-in-from-left"
                : "slide-in-from-right",
            )}
          >
            {ordered.map((destination) => (
              <div
                key={destination._id || destination.name}
                className="shrink-0 basis-[85%] sm:basis-[47%] lg:basis-[46%]"
              >
                <DestinationCart destination={destination} />
              </div>
            ))}
          </div>
        </div>

        {/* Counter, progress line and prev/next controls */}
        <div className="mt-10 flex items-center gap-5 lg:mt-14 lg:gap-8">
          <p
            className="font-serif text-2xl text-neutral-900"
            aria-live="polite"
          >
            {index + 1}/{total}
          </p>
          <div
            className="relative h-px flex-1 bg-neutral-200"
            aria-hidden="true"
          >
            <div
              className="absolute inset-y-0 left-0 bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex shrink-0 gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={goPrev}
              disabled={total <= 1}
              aria-label="Previous destinations"
              className="size-12 rounded-full border-neutral-300 text-neutral-500 transition-colors hover:border-primary hover:text-primary [&_svg]:size-5"
            >
              <ArrowLeft />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={goNext}
              disabled={total <= 1}
              aria-label="Next destinations"
              className="size-12 rounded-full border-neutral-300 text-neutral-500 transition-colors hover:border-primary hover:text-primary [&_svg]:size-5"
            >
              <ArrowRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
