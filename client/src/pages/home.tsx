import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import RanklistSection from "@/components/ranklist-section";
import TrainingSection from "@/components/training-section";
import AnnouncementsSection from "@/components/announcements-section";
import BlogSection from "@/components/blog-section";
import CalendarSection from "@/components/calendar-section";
import IOISection from "@/components/ioi-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <RanklistSection />
      <TrainingSection />
      <AnnouncementsSection />
      <BlogSection />
      <CalendarSection />
      <IOISection />
      <Footer />
    </div>
  );
}
