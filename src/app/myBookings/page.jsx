import { Suspense } from "react";
import { headers } from "next/headers";
import MyBookingCart from "@/components/booking/MyBookingCart";
import { auth } from "@/lib/auth";
import { jwtServerFetch } from "../../lib/api-server";

async function MyBookingsList() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return (
      <p className="border border-neutral-200 bg-white px-6 py-12 text-center text-muted-foreground">
        Please login first.
      </p>
    );
  }

  let bookings = [];
  let loadFailed = false;
  try {
    // jwtServerFetch returns a Response, so parse it like other pages do.
    // The backend derives the caller's email from the verified JWT, so no
    // identity header is sent (or trusted) here.
    const response = await jwtServerFetch("/my-booking");
    if (!response.ok) {
      throw new Error(`Failed to fetch bookings: ${response.status}`);
    }
    const data = await response.json();
    bookings = Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Failed to load bookings:", error);
    loadFailed = true;
    bookings = [];
  }

  if (bookings.length === 0) {
    return (
      <p className="border border-neutral-200 bg-white px-6 py-12 text-center text-muted-foreground">
        {loadFailed
          ? "Failed to load bookings. Please try again."
          : "No bookings yet."}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {bookings.map((booking) => (
        <MyBookingCart key={booking._id} booking={booking} />
      ))}
    </div>
  );
}

function MyBookingsFallback() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <div key={index} className="h-56 animate-pulse bg-neutral-200" />
      ))}
    </div>
  );
}

const MyBookingPage = () => {
  return (
    <section className="bg-stone-50 px-5 pb-20 pt-32 sm:px-8 lg:pb-24">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serif text-4xl font-normal tracking-tight text-neutral-900 sm:text-5xl">
          My Bookings
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Manage and view your upcoming travel plans
        </p>

        <div className="mt-10">
          <Suspense fallback={<MyBookingsFallback />}>
            <MyBookingsList />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

export default MyBookingPage;
