import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Heart, Users, Target, Award } from "lucide-react";

const OurStory = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Our Story
            </h1>
            <p className="text-xl text-muted-foreground">
              Empowering farmers with technology for sustainable and profitable agriculture
            </p>
          </div>

          <div className="prose prose-lg mx-auto space-y-8">
            <div className="bg-card p-8 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <Heart className="w-10 h-10 text-primary" />
                <h2 className="text-3xl font-bold text-foreground m-0">Our Mission</h2>
              </div>
              <p className="text-muted-foreground">
                Krishak-Saarathi was born from a simple yet powerful vision: to bridge the gap between 
                traditional farming wisdom and modern technology. We believe that every farmer deserves 
                access to tools and insights that can transform their livelihood while preserving the 
                environment for future generations.
              </p>
            </div>

            <div className="bg-card p-8 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <Target className="w-10 h-10 text-primary" />
                <h2 className="text-3xl font-bold text-foreground m-0">Our Vision</h2>
              </div>
              <p className="text-muted-foreground">
                We envision a future where technology enables farmers to make data-driven decisions, 
                optimize resource usage, and achieve sustainable growth. Our goal is to become the 
                trusted partner for millions of farmers across India, helping them increase productivity 
                while reducing environmental impact.
              </p>
            </div>

            <div className="bg-card p-8 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <Users className="w-10 h-10 text-primary" />
                <h2 className="text-3xl font-bold text-foreground m-0">Our Impact</h2>
              </div>
              <p className="text-muted-foreground">
                Since our inception, we've partnered with thousands of farmers across diverse crop types 
                and regions. Our technology has helped save millions of liters of water, reduced chemical 
                usage, and increased crop yields significantly. We're proud to contribute to India's 
                agricultural transformation while supporting the livelihoods of farming communities.
              </p>
            </div>

            <div className="bg-card p-8 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <Award className="w-10 h-10 text-primary" />
                <h2 className="text-3xl font-bold text-foreground m-0">Our Values</h2>
              </div>
              <ul className="text-muted-foreground space-y-3">
                <li><strong className="text-foreground">Innovation:</strong> Continuously evolving our technology to meet farmers' needs</li>
                <li><strong className="text-foreground">Sustainability:</strong> Promoting practices that protect our planet</li>
                <li><strong className="text-foreground">Accessibility:</strong> Making advanced technology affordable and easy to use</li>
                <li><strong className="text-foreground">Partnership:</strong> Building long-term relationships with farming communities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OurStory;
