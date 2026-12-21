import { Suspense } from "react";
import { headers } from "next/headers";

import BookingViewDetails from "@/components/booking/BookingViewDetails";
import { auth } from "@/lib/auth";
import { jwtServerFetch } from "@/lib/api-server";

async function BookingDetails({ params }) {
  const { id } = await params;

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

  // The single-booking endpoint (GET /my-bookDetails/:id) returns an
  // empty body even for real bookings, so reuse the list endpoint that
  // My Bookings already uses and pick the booking by id from it. The
  // backend filters that list by the user's email.
  let booking = null;
  let loadFailed = false;
  try {
    // jwtServerFetch returns a Response, so parse it like other pages do.
    // The backend derives the caller's email from the verified JWT, so no
    // identity header is sent (or trusted) here.
    const response = await jwtServerFetch("/my-booking");
    if (!response.ok) {
      throw new Error(`Failed to fetch bookings: ${response.status}`);
    }
    const bookings = await response.json();
    const list = Array.isArray(bookings) ? bookings : [];
    booking = list.find((item) => String(item?._id) === String(id)) ?? null;
  } catch (error) {
    console.error("Failed to load booking details:", error);
    loadFailed = true;
  }

  const sessionEmail = String(session.user.email ?? "")
    .trim()
    .toLowerCase();
  // Fail closed: both emails must be present and equal. A booking without
  // an email is never treated as owned (previously it was viewable by any
  // signed-in user).
  const isOwner =
    booking &&
    typeof booking === "object" &&
    !Array.isArray(booking) &&
    Boolean(sessionEmail) &&
    Boolean(booking.email) &&
    String(booking.email).trim().toLowerCase() === sessionEmail;

  if (!isOwner) {
    return (
      <p className="border border-neutral-200 bg-white px-6 py-12 text-center text-muted-foreground">
        {loadFailed
          ? "Failed to load booking. Please try again."
          : "Booking not found."}
      </p>
    );
  }

  return <BookingViewDetails booking={booking} />;
}

function BookingDetailsFallback() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-5 w-44 bg-neutral-200" />
        <div className="h-7 w-28 rounded-full bg-neutral-200" />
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
          <div className="h-7 w-44 bg-neutral-200" />
          <div className="h-10 w-28 bg-neutral-200" />
          <div className="h-11 w-full bg-neutral-200" />
          <div className="h-11 w-full bg-neutral-200" />
          <div className="h-11 w-full bg-neutral-200" />
        </div>
      </div>
    </div>
  );
}

const BookingDetailsPage = ({ params }) => {
  return (
    <section className="bg-stone-50 px-5 pb-20 pt-32 sm:px-8 lg:pb-24">
      <div className="mx-auto max-w-6xl">
        <Suspense fallback={<BookingDetailsFallback />}>
          <BookingDetails params={params} />
        </Suspense>
      </div>
    </section>
  );
};

export default BookingDetailsPage;
