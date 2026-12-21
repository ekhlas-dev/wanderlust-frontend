import Image from "next/image";
import Link from "next/link";
import Form from "next/form";
import { ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const searchFields = [
  { id: "location", label: "Location", placeholder: "Address, City Or Zip" },
  { id: "date", label: "Date/Duration", placeholder: "Anytime/3 Days" },
  { id: "budget", label: "Budget", placeholder: "$0-$3000" },
  { id: "people", label: "People", placeholder: "5-10" },
];

export default function Banner() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden">
      {/* Background image */}
      <Image
        src="/assets/Banner.png"
        alt="Aerial view of a coastal bay surrounded by green hills"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />

      {/* Hero content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-16 pt-40 text-center">
        <h1 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[86px]">
          Discover Your
          <br />
          Next Adventure
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          Explore breathtaking destinations and create unforgettable memories
          with our curated travel experiences.
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          {/* shadcn button style on a semantic Link, square corners to match the design */}
          <Link
            href="/destinations"
            className={cn(
              buttonVariants({ variant: "default" }),
              "group h-auto gap-6 rounded-none px-7 py-3.5 text-sm font-medium uppercase tracking-wide hover:bg-[#0786a3]",
            )}
          >
            Explore Now
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/destinations"
            className="bg-white/25 px-7 py-3.5 text-sm font-medium uppercase tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-white/35"
          >
            View Destination
          </Link>
        </div>
      </div>

      {/* Search bar */}
      <Form
        action="/destinations"
        className="relative z-10 grid grid-cols-2 bg-white/20 backdrop-blur-md lg:grid-cols-[1fr_1fr_1fr_1fr_180px]"
      >
        {searchFields.map((field) => (
          <label
            key={field.id}
            htmlFor={field.id}
            className="border-white/30 px-5 py-4 text-left odd:border-r sm:px-7 sm:py-5 lg:border-r lg:last:border-r-0"
          >
            <span className="block text-base font-medium leading-tight text-white sm:text-lg">
              {field.label}
            </span>
            <input
              id={field.id}
              name={field.id}
              type="text"
              placeholder={field.placeholder}
              className="mt-1 w-full bg-transparent text-sm text-white/85 outline-none placeholder:text-white/80"
            />
          </label>
        ))}
        <Button
          type="submit"
          variant="default"
          className="col-span-2 h-auto rounded-none py-4 text-base font-semibold hover:bg-[#0786a3] sm:py-5 lg:col-span-1"
        >
          Search
        </Button>
      </Form>
    </section>
  );
}
