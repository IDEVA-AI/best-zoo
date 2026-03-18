import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutTimeline from "@/components/AboutTimeline";
import Services from "@/components/Services";
import Comparison from "@/components/Comparison";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import VideoCarousel from "@/components/VideoCarousel";
import InstagramFeed from "@/components/InstagramFeed";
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
      <Testimonials />
      <VideoCarousel />
      <InstagramFeed />
      <CTASection />
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
);

export default Index;
