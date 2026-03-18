import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutTimeline from "@/components/AboutTimeline";
import Services from "@/components/Services";
import Comparison from "@/components/Comparison";
import TeamGallery from "@/components/TeamGallery";
import Testimonials from "@/components/Testimonials";
import BlogTips from "@/components/BlogTips";
import VideoCarousel from "@/components/VideoCarousel";
import InstagramFeed from "@/components/InstagramFeed";
import FAQ from "@/components/FAQ";
import LocationMap from "@/components/LocationMap";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => (
  <div className="min-h-screen bg-background text-foreground antialiased">
    <Navbar />
    <main>
      <Hero />
      <AboutTimeline />
      <Services />
      <Comparison />
      <TeamGallery />
      <Testimonials />
      <BlogTips />
      <VideoCarousel />
      <InstagramFeed />
      <FAQ />
      <LocationMap />
      <CTASection />
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
);

export default Index;
