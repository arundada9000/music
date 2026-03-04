import FeaturedCourses from "@/components/FeaturedCourses";
import HeroSection from "@/components/HeroSection";
import Instructors from "@/components/Instructors";
// import TestimonialsCards from "@/components/TestimonialsCards";
import { GridBackground } from "@/components/ui/GridBackground";
import UpcomingWebinars from "@/components/UpcomingWebinars";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <main className="min-h-screen bg-black/96 antialiased bg-grid-white/22 ">
      <HeroSection />
      <FeaturedCourses />
      <WhyChooseUs />
      <GridBackground />
      <UpcomingWebinars />
      <Instructors />
      {/* <TestimonialsCards /> */}
    </main>
  );
}
