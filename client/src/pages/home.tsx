import HeroSection from "@/components/hero-section";
import Achievements from "@/components/achievements";
import CaseStudies from "@/components/case-studies";
import Technology from "@/components/technology";
import Testimonials from "@/components/testimonials";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Globe, Shield, Leaf } from "lucide-react";

export default function Home() {
  return (
    <div className="pt-16" data-testid="home-page">
      <HeroSection />
      <Achievements />
      <CaseStudies />
      
      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-electric/20 to-neon-purple/20 relative overflow-hidden" data-testid="cta-section">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-glow" data-testid="cta-title">
            Ready to Light Up Your Sky?
          </h2>
          <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto" data-testid="cta-description">
            Join 1000+ satisfied clients who chose WindDot for their unforgettable drone light show experiences
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              className="bg-electric text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-electric/90 animate-pulse-glow"
              data-testid="cta-book-now"
            >
              Book Your Show Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black"
              data-testid="cta-pricing-guide"
            >
              View Pricing Guide
            </Button>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Card className="bg-black/30 backdrop-blur-sm p-6 rounded-xl border border-electric/20">
              <div className="text-2xl font-bold text-electric mb-2" data-testid="support-stat">24/7</div>
              <div className="text-gray-300">Customer Support</div>
            </Card>
            <Card className="bg-black/30 backdrop-blur-sm p-6 rounded-xl border border-electric/20">
              <div className="text-2xl font-bold text-gold mb-2" data-testid="guarantee-stat">100%</div>
              <div className="text-gray-300">Satisfaction Guarantee</div>
            </Card>
            <Card className="bg-black/30 backdrop-blur-sm p-6 rounded-xl border border-electric/20">
              <div className="text-2xl font-bold text-neon-purple mb-2" data-testid="leadtime-stat">4-6 weeks</div>
              <div className="text-gray-300">Typical Lead Time</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Values Section */}
      <section className="py-20 bg-navy" data-testid="values-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6" data-testid="values-title">
              Why Choose <span className="text-electric">WindDot</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-electric/20 text-center group hover:border-electric transition-all">
              <div className="w-16 h-16 bg-electric/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-electric/30 transition-colors">
                <Globe className="w-8 h-8 text-electric" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-electric">Global Network</h3>
              <p className="text-gray-300">
                Operations in 100+ cities across 6 continents with local certified teams ensuring seamless execution worldwide.
              </p>
            </Card>
            
            <Card className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-electric/20 text-center group hover:border-electric transition-all">
              <div className="w-16 h-16 bg-electric/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-electric/30 transition-colors">
                <Shield className="w-8 h-8 text-electric" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-electric">Safety First</h3>
              <p className="text-gray-300">
                Zero incidents across 10,000+ performances with comprehensive insurance coverage and certified pilots.
              </p>
            </Card>
            
            <Card className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-electric/20 text-center group hover:border-electric transition-all">
              <div className="w-16 h-16 bg-electric/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-electric/30 transition-colors">
                <Leaf className="w-8 h-8 text-electric" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-electric">Eco-Friendly</h3>
              <p className="text-gray-300">
                Zero emissions alternative to fireworks with no noise pollution, debris, or environmental impact.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <Technology />
      <Testimonials />
    </div>
  );
}
