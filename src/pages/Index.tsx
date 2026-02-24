import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FilmReelEvents from "@/components/FilmReelEvents";
import ScheduleSection from "@/components/ScheduleSection";
import SponsorsSection from "@/components/SponsorsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <FilmReelEvents />
      <ScheduleSection />
      <SponsorsSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
