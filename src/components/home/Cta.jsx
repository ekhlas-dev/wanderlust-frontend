import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Cta() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden"
    >
      {/* Background image: aerial island with a plane over it */}
      <Image
        src="/assets/CTA.png"
        alt="Aerial view of a plane flying over a tropical island"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Dark vignette: faded edges, brighter center around the plane */}
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.85)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-24 text-center lg:py-32">
        <h2
          id="cta-heading"
          className="font-serif text-4xl font-normal tracking-tight text-white sm:text-5xl"
        >
          Ready To Start Your Journey?
        </h2>
        <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">
          Join thousands of travelers who have discovered the world with us
        </p>
        {/* shadcn button style on a semantic Link, square corners to match the design */}
        <Link
          href="/destinations"
          className={cn(
            buttonVariants({ variant: "secondary" }),
            "group mt-10 h-auto gap-8 rounded-none bg-white px-7 py-3.5 text-sm font-medium uppercase tracking-wide text-neutral-900 hover:bg-white/90",
          )}
        >
          Book Your Trip Today
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
