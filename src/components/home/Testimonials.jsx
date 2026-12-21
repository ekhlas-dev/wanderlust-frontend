"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote:
      "\u201CThe Bali Trip Was Absolutely Magical! Every Detail Was Perfectly Planned. The Resorts Were Luxurious And The Cultural Experiences Were Unforgettable.\u201D",
    name: "Michael Chen",
    location: "Singapore",
    image: "/assets/person2.png",
    imageAlt: "Portrait of Michael Chen",
  },
  {
    quote:
      "\u201CSwiss Alps Adventure Exceeded All Expectations. The Mountain Views Were Breathtaking And Our Guide Was Incredibly Knowledgeable. Highly Recommend!\u201D",
    name: "Sarah Johnson",
    location: "New York, USA",
    image: "/assets/person1.png",
    imageAlt: "Portrait of Sarah Johnson",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("next");

  const goNext = () => {
    setDirection("next");
    setIndex((current) => (current + 1) % testimonials.length);
  };

  const goPrev = () => {
    setDirection("prev");
    setIndex(
      (current) => (current - 1 + testimonials.length) % testimonials.length,
    );
  };

  // Rotate the list so the current testimonial always leads.
  // Desktop shows the first two, mobile shows only the first (see grid classes).
  const ordered = [
    ...testimonials.slice(index),
    ...testimonials.slice(0, index),
  ];

  return (
    <section
      aria-labelledby="what-travelers-say"
      className="bg-white px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header with arrow controls */}
        <div className="flex items-center justify-between gap-6">
          <div>
            <h2
              id="what-travelers-say"
              className="font-serif text-4xl font-normal tracking-tight text-neutral-900 sm:text-5xl"
            >
              What Travelers Say
            </h2>
            <p className="mt-3 text-base text-neutral-500">
              Real experiences from our happy travelers
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={goPrev}
              aria-label="Previous testimonials"
              className="size-12 rounded-full border-neutral-300 text-neutral-400 transition-colors hover:border-primary hover:text-primary [&_svg]:size-5"
            >
              <ArrowLeft />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={goNext}
              aria-label="Next testimonials"
              className="size-12 rounded-full border-neutral-300 text-neutral-400 transition-colors hover:border-primary hover:text-primary [&_svg]:size-5"
            >
              <ArrowRight />
            </Button>
          </div>
        </div>

        {/* Testimonial cards: slide animation replays on every index change */}
        <div
          key={index}
          className={`mt-12 grid gap-5 md:grid-cols-2 [&>*:nth-child(2)]:hidden md:[&>*:nth-child(2)]:flex animate-in fade-in duration-300 ${
            direction === "prev" ? "slide-in-from-left" : "slide-in-from-right"
          }`}
        >
          {ordered.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="h-full rounded-none bg-white shadow-none ring-1 ring-neutral-200 [--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(7)]"
            >
              <CardContent className="flex h-full gap-5 sm:gap-6">
                <blockquote className="flex min-w-0 flex-1 flex-col">
                  <p className="font-serif text-xl leading-snug text-neutral-900 sm:text-[22px]">
                    {testimonial.quote}
                  </p>
                  <footer className="mt-auto pt-8 sm:pt-10">
                    <p className="text-[15px] text-primary">
                      — {testimonial.name}
                    </p>
                    <p className="mt-0.5 pl-5 text-[13px] text-neutral-500">
                      {testimonial.location}
                    </p>
                  </footer>
                </blockquote>
                <div className="relative aspect-[218/264] w-32 shrink-0 self-start sm:w-40 lg:w-44 xl:w-[218px]">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.imageAlt}
                    fill
                    sizes="(min-width: 1280px) 218px, (min-width: 1024px) 176px, (min-width: 640px) 160px, 128px"
                    className="object-cover"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
