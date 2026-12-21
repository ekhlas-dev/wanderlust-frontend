"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, SquarePen } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { jwtClientFetch } from "@/lib/api-client";

const categories = ["Beach", "Mountain", "City", "Cultural", "Adventure"];

const fieldClass =
  "h-11 rounded-none border-neutral-200 bg-[#f8fafc] text-neutral-900 placeholder:text-neutral-400 focus-visible:border-primary focus-visible:ring-primary/30";

const EditDestinationButton = ({ destination }) => {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const initialCategory = categories.includes(destination.category)
    ? destination.category
    : undefined;
  const initialDepartureDate = destination.departureDate
    ? String(destination.departureDate).slice(0, 10)
    : "";

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setIsSubmitting(true);
    setError("");

    try {
      await jwtClientFetch(`/destinations/${destination._id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      });

      setIsSubmitting(false);
      setIsEditing(false);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update destination. Please try again.",
      );
      setIsSubmitting(false);
    }
  }

  function handleOpenChange(nextOpen) {
    if (!nextOpen && isSubmitting) {
      return;
    }
    if (nextOpen) {
      setError("");
      setIsSubmitting(false);
    }
    setIsEditing(nextOpen);
  }

  return (
    <Dialog open={isEditing} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-none border-neutral-300 bg-white px-6 text-neutral-900 hover:bg-neutral-50"
          />
        }
      >
        <SquarePen />
        Edit
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-none bg-white p-6 shadow-xl sm:max-w-2xl sm:p-8">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl font-normal tracking-tight text-neutral-900">
            Edit Destination
          </DialogTitle>
          <DialogDescription>
            Update the destination details below and save your changes.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Destination name */}
          <div className="space-y-2">
            <Label htmlFor="name">Destination Name</Label>

            <Input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={
                destination.name || destination.destinationName || ""
              }
              placeholder="Bali Paradise"
              className={fieldClass}
            />
          </div>

          {/* Country + category */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                name="country"
                type="text"
                required
                defaultValue={destination.country || ""}
                placeholder="Indonesia"
                className={fieldClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select name="category" defaultValue={initialCategory} required>
                <SelectTrigger
                  id="category"
                  className="h-11 w-full rounded-none border-neutral-200 bg-[#f8fafc] text-neutral-900 data-placeholder:text-neutral-400 focus-visible:border-primary focus-visible:ring-primary/30"
                >
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Price + duration */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="price">Price (USD)</Label>
              <Input
                id="price"
                name="price"
                type="number"
                required
                min="0"
                step="any"
                inputMode="numeric"
                defaultValue={destination.price ?? ""}
                placeholder="e.g., 1299"
                className={fieldClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duration</Label>
              <Input
                id="duration"
                name="duration"
                type="text"
                required
                defaultValue={destination.duration || ""}
                placeholder="e.g., 7 Days/6 Nights"
                className={fieldClass}
              />
            </div>
          </div>

          {/* Departure date */}
          <div className="space-y-2">
            <Label htmlFor="departureDate">Departure Date</Label>
            <Input
              id="departureDate"
              name="departureDate"
              type="date"
              required
              defaultValue={initialDepartureDate}
              className={fieldClass}
            />
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              name="imageUrl"
              type="url"
              required
              defaultValue={destination.imageUrl || destination.image || ""}
              placeholder="https://example.com/image.jpg"
              className={fieldClass}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              required
              rows={5}
              defaultValue={destination.description || ""}
              placeholder="Describe the travel experience..."
              className="min-h-36 rounded-none border-neutral-200 bg-[#f8fafc] text-neutral-900 placeholder:text-neutral-400 focus-visible:border-primary focus-visible:ring-primary/30"
            />
          </div>

          {error ? (
            <p
              role="alert"
              className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              {error}
            </p>
          ) : null}

          {/* Actions */}
          <div className="flex flex-col-reverse justify-end gap-3 pt-2 sm:flex-row">
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting}
                  className="h-auto rounded-none border-red-300 px-5 py-2.5 text-red-500 hover:bg-red-50 hover:text-red-600"
                />
              }
            >
              Cancel
            </DialogClose>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-auto rounded-none px-5 py-2.5"
            >
              <Save />
              {isSubmitting ? "Updating..." : "Update Destination"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditDestinationButton;
