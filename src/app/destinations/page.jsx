import { Suspense } from "react";
import Link from "next/link";
import DestinationCart from "@/components/fetures/DestinationCart";

function firstValue(value) {
  if (Array.isArray(value)) return value[0] || "";
  return value || "";
}

function matchesFilters(destination, filters) {
  const location = filters.location.trim().toLowerCase();
  if (location) {
    const haystack = [
      destination.name,
      destination.destinationName,
      destination.country,
      destination.category,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(location)) return false;
  }

  // Budget text like "$0-$3000" -> between; "$500" -> at most 500.
  const budgetNumbers = (filters.budget.match(/\d+(?:\.\d+)?/g) || []).map(
    Number,
  );
  if (budgetNumbers.length > 0) {
    const price = Number(destination.price);
    if (!Number.isFinite(price)) return false;
    if (budgetNumbers.length >= 2) {
      const [min, max] = [
        Math.min(...budgetNumbers),
        Math.max(...budgetNumbers),
      ];
      if (price < min || price > max) return false;
    } else if (price > budgetNumbers[0]) {
      return false;
    }
  }

  // Banner date field is free text ("Anytime/3 Days"); only an ISO
  // date (YYYY-MM-DD) can be matched reliably against departureDate.
  if (/^\d{4}-\d{2}-\d{2}$/.test(filters.date.trim())) {
    const departure = String(destination.departureDate || "").slice(0, 10);
    if (departure !== filters.date.trim()) return false;
  }

  return true;
}

const API_URL = (
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV !== "production" ? "http://localhost:5000" : "")
).replace(/\/+$/, "");

async function fetchDestinations() {
  try {
    const response = await fetch(`${API_URL}/destinations`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch destinations: ${response.status}`);
    }
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Failed to load destinations:", error);
    return [];
  }
}

// Await searchParams inside Suspense so the static shell can prerender.
async function DestinationContent({ searchParamsPromise }) {
  const resolved = searchParamsPromise ? await searchParamsPromise : {};
  const filters = {
    location: firstValue(resolved.location),
    date: firstValue(resolved.date),
    budget: firstValue(resolved.budget),
    people: firstValue(resolved.people),
  };
  const activeFilters = Object.entries(filters).filter(
    ([, value]) => value.trim() !== "",
  );

  const destinations = await fetchDestinations();
  const visible =
    activeFilters.length > 0
      ? destinations.filter((destination) =>
          matchesFilters(destination, filters),
        )
      : destinations;

  return (
    <>
      {activeFilters.length > 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          Showing results for{" "}
          <span className="font-medium text-neutral-900">
            {activeFilters
              .map(([key, value]) => `${key}: ${value}`)
              .join(" · ")}
          </span>{" "}
          —{" "}
          <Link
            href="/destinations"
            className="font-medium text-primary underline underline-offset-4"
          >
            Clear search
          </Link>
        </p>
      ) : null}

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {visible.length === 0 ? (
          <p className="border border-neutral-200 bg-white px-6 py-12 text-center text-muted-foreground sm:col-span-2 lg:col-span-3">
            {activeFilters.length > 0 ? (
              <>
                No destinations match your search.{" "}
                <Link
                  href="/destinations"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Clear search
                </Link>
              </>
            ) : (
              "No destinations available yet."
            )}
          </p>
        ) : (
          visible.map((destination) => (
            <DestinationCart key={destination._id} destination={destination} />
          ))
        )}
      </div>
    </>
  );
}

function DestinationListFallback() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((index) => (
        <div key={index} aria-hidden="true" className="animate-pulse">
          <div className="aspect-[16/10] w-full bg-neutral-200" />
          <div className="mt-4 space-y-2.5">
            <div className="h-4 w-20 bg-neutral-200" />
            <div className="flex items-baseline justify-between gap-3">
              <div className="h-6 w-36 max-w-full bg-neutral-200" />
              <div className="h-6 w-24 shrink-0 bg-neutral-200" />
            </div>
            <div className="h-4 w-32 bg-neutral-200" />
            <div className="h-4 w-24 bg-neutral-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

const Destinationpage = ({ searchParams }) => {
  return (
    <section className="bg-stone-50 px-5 pb-20 pt-32 sm:px-8 lg:pb-24">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serif text-4xl font-normal tracking-tight text-neutral-900 sm:text-5xl">
          Destinations
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Explore and view your upcoming travel destinations
        </p>

        <Suspense fallback={<DestinationListFallback />}>
          <DestinationContent searchParamsPromise={searchParams} />
        </Suspense>
      </div>
    </section>
  );
};

export default Destinationpage;
