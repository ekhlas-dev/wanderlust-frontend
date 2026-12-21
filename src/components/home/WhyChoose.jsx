import { Headset, Map, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    description:
      "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
  },
  {
    icon: Map,
    title: "Expert Guides",
    description:
      "Local experts who bring destinations to life with authentic cultural insights.",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    description:
      "Round-the-clock customer service to assist you wherever your journey takes you.",
  },
];

export default function WhyChoose() {
  return (
    <section
      aria-labelledby="why-choose-wanderlust"
      className="bg-[#edfcff] px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2
            id="why-choose-wanderlust"
            className="font-serif text-4xl font-normal tracking-tight text-neutral-900 sm:text-5xl"
          >
            Why Choose Wanderlust
          </h2>
          <p className="mt-3 text-base text-neutral-500">
            Your trusted partner for exceptional travel experiences
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="h-full rounded-none bg-white shadow-sm ring-1 ring-black/5 [--card-spacing:--spacing(8)] sm:[--card-spacing:--spacing(9)]"
            >
              <CardContent>
                <feature.icon
                  aria-hidden="true"
                  className="size-10 text-primary"
                  strokeWidth={1.75}
                />
                <h3 className="mt-6 font-serif text-2xl font-normal text-neutral-900">
                  {feature.title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-neutral-500">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
