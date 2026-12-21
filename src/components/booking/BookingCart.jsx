"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowRight, Check } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { jwtClientFetch } from "@/lib/api-client";

const BOOKING_PERKS = [
  "Free cancellation up to 7 days",
  "Travel insurance included",
  "24/7 customer support",
];

function toLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const BookingCart = ({ destination }) => {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [departureDate, setDepartureDate] = useState(
    typeof destination?.departureDate === "string"
      ? destination.departureDate.slice(0, 10)
      : "",
  );

  const [isLoading, setIsLoading] = useState(false);

  const price = Number(destination?.price);

  const hasPrice =
    destination?.price !== undefined &&
    destination?.price !== "" &&
    Number.isFinite(price);

  const handleBooking = async () => {
    if (isLoading) return;

    // The button stays clickable while the session loads; re-check the
    // session here instead of trusting state captured during loading.
    let currentUser = user;
    if (isPending || !currentUser) {
      try {
        const result = await authClient.getSession();
        currentUser = result?.data?.user || null;
      } catch {
        currentUser = null;
      }
    }

    if (!currentUser) {
      alert("Please login first to book this destination.");
      router.push("/signin");
      return;
    }

    if (!departureDate) {
      alert("Please select a departure date!");
      return;
    }

    if (departureDate < toLocalDateString(new Date())) {
      alert(
        "Departure date cannot be in the past. Please select a future date.",
      );
      return;
    }

    const { _id, ...destinationInfo } = destination;

    const bookingData = {
      userName: currentUser.name,
      email: currentUser.email,
      departureDate,
      destinationId: _id,
      destinationInfo,
    };

    try {
      setIsLoading(true);

      // jwtClientFetch throws on non-2xx, so reaching this line
      // means Express accepted the booking.
      await jwtClientFetch("/booking", {
        method: "POST",
        body: JSON.stringify(bookingData),
      });

      alert("Booking successful!");

      router.push("/myBookings");
    } catch (error) {
      console.error("Booking Error:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Booking failed. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <aside id="booking" className="scroll-mt-32 self-start lg:sticky lg:top-28">
      <Card className="rounded-none bg-white shadow-none ring-1 ring-neutral-200 [--card-spacing:--spacing(6)]">
        <CardContent>
          <p className="text-sm text-muted-foreground">Starting from</p>

          {hasPrice && (
            <p className="mt-1 text-4xl font-semibold tracking-tight text-primary">
              ${price.toLocaleString("en-US")}
            </p>
          )}

          <p className="mt-1 text-sm text-muted-foreground">per person</p>

          <hr className="my-5 border-neutral-200" />

          <label className="mb-2 block text-sm font-medium">
            Select Departure Date
          </label>

          <Input
            type="date"
            value={departureDate}
            onChange={(e) => setDepartureDate(e.target.value)}
            className="h-11 rounded-none border-neutral-200 bg-[#f8fafc]"
          />

          <Button
            type="button"
            onClick={handleBooking}
            disabled={isLoading}
            className="mt-5 h-12 w-full rounded-none text-base hover:bg-[#0786a3]"
          >
            {isLoading ? "Booking..." : "Book Now"}
            {!isLoading && <ArrowRight />}
          </Button>

          <ul className="mt-5 space-y-2.5 text-sm text-neutral-700">
            {BOOKING_PERKS.map((perk) => (
              <li key={perk} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                {perk}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </aside>
  );
};

export default BookingCart;
