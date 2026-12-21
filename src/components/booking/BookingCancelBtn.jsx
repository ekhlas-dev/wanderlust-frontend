"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Ban, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { jwtClientFetch } from "@/lib/api-client";

const BookingCancelBtn = ({ booking }) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [error, setError] = useState("");

  const info = booking?.destinationInfo ?? booking ?? {};
  const destinationName = info.name || info.destinationName || "this booking";

  const isCancelled =
    String(booking?.status || "").toLowerCase() === "cancelled";

  async function handleCancel() {
    setIsCancelling(true);
    setError("");

    try {
      const response = await jwtClientFetch(`/book-cancel/${booking._id}`, {
        method: "DELETE",
        body: JSON.stringify({ status: "cancelled" }),
      });
      const result = await response.json().catch(() => ({}));

      // deleteOne() reports deletedCount (not matchedCount).
      if (result?.deletedCount === 0 || result?.matchedCount === 0) {
        throw new Error("Booking not found.");
      }

      setIsCancelling(false);
      setIsOpen(false);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to cancel booking. Please try again.",
      );
      setIsCancelling(false);
    }
  }

  function handleOpenChange(nextOpen) {
    if (!nextOpen && isCancelling) {
      return;
    }
    if (nextOpen) {
      setError("");
      setIsCancelling(false);
    }
    setIsOpen(nextOpen);
  }

  if (isCancelled) {
    return (
      <Button
        type="button"
        variant="outline"
        disabled
        className="h-11 rounded-none border-red-300 bg-white px-5 text-red-500"
      >
        <Ban />
        Cancelled
      </Button>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-none border-red-300 bg-white px-5 text-red-500 hover:bg-red-50 hover:text-red-600"
          />
        }
      >
        <Trash2 />
        Cancel
      </DialogTrigger>

      <DialogContent className="rounded-none bg-white p-6 shadow-xl sm:max-w-md sm:p-8">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl font-normal tracking-tight text-neutral-900">
            Cancel Booking
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to cancel your booking for{" "}
            <span className="font-semibold text-neutral-900">
              &ldquo;{destinationName}&rdquo;
            </span>
            ? This booking will be marked as cancelled.
          </DialogDescription>
        </DialogHeader>

        {error ? (
          <p
            role="alert"
            className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
          >
            {error}
          </p>
        ) : null}

        <div className="flex flex-col-reverse justify-end gap-3 pt-2 sm:flex-row">
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                disabled={isCancelling}
                className="h-auto rounded-none border-neutral-300 px-5 py-2.5 text-neutral-900 hover:bg-neutral-50"
              />
            }
          >
            Keep Booking
          </DialogClose>
          <Button
            type="button"
            onClick={handleCancel}
            disabled={isCancelling}
            className="h-auto rounded-none bg-red-600 px-5 py-2.5 text-white hover:bg-red-700"
          >
            <Trash2 />
            {isCancelling ? "Cancelling..." : "Cancel Booking"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingCancelBtn;
