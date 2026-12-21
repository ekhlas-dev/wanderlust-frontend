"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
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

const DeleteDestinationButton = ({ destination }) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  const destinationName =
    destination?.name || destination?.destinationName || "this destination";

  async function handleDelete() {
    setIsDeleting(true);
    setError("");

    try {
      await jwtClientFetch(`/destinations/${destination._id}`, {
        method: "DELETE",
      });

      setIsDeleting(false);
      setIsOpen(false);
      router.push("/destinations");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete destination. Please try again.",
      );
      setIsDeleting(false);
    }
  }

  function handleOpenChange(nextOpen) {
    if (!nextOpen && isDeleting) {
      return;
    }
    if (nextOpen) {
      setError("");
      setIsDeleting(false);
    }
    setIsOpen(nextOpen);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-none border-red-300 bg-white px-6 text-red-500 hover:bg-red-50 hover:text-red-600"
          />
        }
      >
        <Trash2 />
        Delete
      </DialogTrigger>

      <DialogContent className="rounded-none bg-white p-6 shadow-xl sm:max-w-md sm:p-8">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl font-normal tracking-tight text-neutral-900">
            Delete Destination
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete{" "}
            <span className="font-semibold text-neutral-900">
              &ldquo;{destinationName}&rdquo;
            </span>
            ? This action cannot be undone.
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
                disabled={isDeleting}
                className="h-auto rounded-none border-neutral-300 px-5 py-2.5 text-neutral-900 hover:bg-neutral-50"
              />
            }
          >
            Cancel
          </DialogClose>
          <Button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="h-auto rounded-none bg-red-600 px-5 py-2.5 text-white hover:bg-red-700"
          >
            <Trash2 />
            {isDeleting ? "Deleting..." : "Delete Destination"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteDestinationButton;
