import WhyChoose from "@/components/home/WhyChoose";
import Testimonials from "@/components/home/Testimonials";
import Cta from "@/components/home/Cta";
import Banner from "@/components/home/Banner";
import FetureDestination from "@/components/shared/FetureDestination";

export default function Home() {
  return (
    <main>
      <Banner />
      <FetureDestination />
      <WhyChoose />
      <Testimonials />
      <Cta />
    </main>
  );
}
