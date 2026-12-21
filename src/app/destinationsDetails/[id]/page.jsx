import { Suspense } from "react";
import DestinationDetailsCart from "@/components/fetures/DestinationDetailsCart";

const API_URL = (
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV !== "production" ? "http://localhost:5000" : "")
).replace(/\/+$/, "");

async function DestinationDetails({ params }) {
  const { id } = await params;
  let destination = null;

  try {
    // Public endpoint: no JWT needed, so use a plain absolute fetch
    // (jwtServerFetch would throw for logged-out visitors).
    const response = await fetch(`${API_URL}/destinations/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });
    if (response.ok) {
      destination = await response.json();
    }
  } catch (error) {
    console.error(`Failed to load destination ${id}:`, error);
    destination = null;
  }

  if (!destination || typeof destination !== "object") {
    return (
      <p className="border border-neutral-200 bg-white px-6 py-12 text-center text-muted-foreground">
        Destination not found.
      </p>
    );
  }

  return <DestinationDetailsCart destination={destination} />;
}

function DestinationDetailsFallback() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-5 w-44 bg-neutral-200" />
        <div className="flex gap-3">
          <div className="h-11 w-28 bg-neutral-200" />
          <div className="h-11 w-32 bg-neutral-200" />
        </div>
      </div>
      <div className="mt-6 aspect-[4/3] w-full bg-neutral-200 sm:aspect-[21/9]" />
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-3">
          <div className="h-4 w-24 bg-neutral-200" />
          <div className="h-12 w-72 max-w-full bg-neutral-200" />
          <div className="h-4 w-56 bg-neutral-200" />
          <div className="h-8 w-40 bg-neutral-200" />
          <div className="h-4 w-full bg-neutral-200" />
          <div className="h-4 w-2/3 bg-neutral-200" />
        </div>
        <div className="space-y-3 border border-neutral-200 bg-white p-6">
          <div className="h-4 w-24 bg-neutral-200" />
          <div className="h-10 w-28 bg-neutral-200" />
          <div className="h-11 w-full bg-neutral-200" />
          <div className="h-12 w-full bg-neutral-200" />
        </div>
      </div>
    </div>
  );
}

const DestinationDetailsPage = ({ params }) => {
  return (
    <section className="bg-stone-50 px-5 pb-20 pt-32 sm:px-8 lg:pb-24">
      <div className="mx-auto max-w-6xl">
        <Suspense fallback={<DestinationDetailsFallback />}>
          <DestinationDetails params={params} />
        </Suspense>
      </div>
    </section>
  );
};

export default DestinationDetailsPage;
