import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import Programs from "@/components/home/Programs";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import DailyTimeline from "@/components/home/DailyTimeline";
import Testimonials from "@/components/home/Testimonials";
import TeamPreview from "@/components/home/TeamPreview";
import GalleryPreview from "@/components/home/GalleryPreview";
import LocationContact from "@/components/home/LocationContact";
import BlogPreview from "@/components/home/BlogPreview";
import CTABanner from "@/components/shared/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Programs />
      <WhyChooseUs />
      <DailyTimeline />
      <CTABanner />
      <Testimonials />
      <TeamPreview />
      <GalleryPreview />
      <LocationContact />
      <BlogPreview />
    </>
  );
}
