"use client";
import { useState } from "react";
import { Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { useRouter } from "next/navigation";
import { jwtClientFetch } from "@/lib/api-client";

const categories = ["Beach", "Mountain", "City", "Cultural", "Adventure"];

const fieldClass =
  "h-11 rounded-none border-neutral-200 bg-[#f8fafc] text-neutral-900 placeholder:text-neutral-400 focus-visible:border-primary focus-visible:ring-primary/30";

export default function AddTravelPackagePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setIsSubmitting(true);
    setError("");

    try {
      await jwtClientFetch("/travel-packages", {
        method: "POST",
        body: JSON.stringify(data),
      });
      router.push("/destinations");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to add travel package. Please try again.",
      );
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-stone-50 px-5 pb-20 pt-32 sm:px-8 lg:pb-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl font-normal tracking-tight text-neutral-900 sm:text-5xl">
          Add New Travel Package
        </h1>
        <div className="mt-8">
          <Card className="rounded-none bg-white shadow-sm ring-1 ring-neutral-200 [--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(8)]">
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Destination name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Destination Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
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
                      placeholder="Indonesia"
                      className={fieldClass}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select name="category" required>
                      <SelectTrigger
                        id="category"
                        className="h-11 w-full rounded-none border-neutral-200 bg-[#f8fafc] text-neutral-900 data-placeholder:text-neutral-400 focus-visible:border-primary focus-visible:ring-primary/30"
                      >
                        <SelectValue placeholder="Beach" />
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
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isSubmitting}
                    onClick={() => router.push("/destinations")}
                    className="h-auto rounded-none border-red-300 px-5 py-2.5 text-red-500 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 />
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-auto rounded-none px-5 py-2.5"
                  >
                    <Save />
                    {isSubmitting ? "Adding..." : "Add Travel Package"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
