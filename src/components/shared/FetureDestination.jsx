import { Suspense } from "react";
import FetureDestinationCarousel from "./FetureDestinationCarousel";

const API_URL = (
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV !== "production" ? "http://localhost:5000" : "")
).replace(/\/+$/, "");

async function fetchDestinations(path) {
  try {
    const response = await fetch(`${API_URL}${path}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });
    if (!response.ok) {
      return null;
    }
    const data = await response.json();
    const items = Array.isArray(data)
      ? data
      : Array.isArray(data?.data)
        ? data.data
        : null;
    return items && items.length > 0 ? items : null;
  } catch (error) {
    // Partial prerendering aborts pending fetches once the static shell is
    // sent; that rejection is expected and the fetch retries at request time.
    if (!error?.message?.includes("During prerendering")) {
      console.error(`Failed to load ${path}:`, error);
    }
    return null;
  }
}

async function fetchFeaturedDestinations() {
  // Prefer the featured endpoint; fall back to the first few destinations.
  const featured = await fetchDestinations("/feture-destination");
  const destinations = featured ?? (await fetchDestinations("/destinations"));
  return (destinations ?? []).slice(0, 5);
}

async function FetureDestinationContent() {
  const destinations = await fetchFeaturedDestinations();
  return <FetureDestinationCarousel destinations={destinations} />;
}

function FetureDestinationFallback() {
  return (
    <section
      aria-hidden="true"
      className="bg-white px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="h-10 w-72 animate-pulse bg-neutral-200 sm:h-12 lg:h-14" />
            <div className="mt-3 h-5 w-80 max-w-full animate-pulse bg-neutral-100" />
          </div>
          <div className="h-12 w-52 animate-pulse bg-neutral-100" />
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14">
          {[0, 1].map((skeleton) => (
            <div key={skeleton} className="animate-pulse">
              <div className="aspect-[16/10] w-full bg-neutral-200" />
              <div className="mt-4 space-y-2.5">
                <div className="h-4 w-20 bg-neutral-200" />
                <div className="flex items-baseline justify-between gap-3">
                  <div className="h-6 w-36 bg-neutral-200" />
                  <div className="h-6 w-24 bg-neutral-200" />
                </div>
                <div className="h-4 w-32 bg-neutral-200" />
                <div className="h-4 w-24 bg-neutral-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FetureDestination() {
  return (
    <Suspense fallback={<FetureDestinationFallback />}>
      <FetureDestinationContent />
    </Suspense>
  );
}
