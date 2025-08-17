import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Building2, Heart, ArrowRight } from "lucide-react";
import { COMPANY_INFO, ACHIEVEMENT_STATS } from "@/lib/constants";
import { useCounterAnimation } from "@/hooks/use-counter-animation";

export default function HeroSection() {
  const worldRecordCounter = useCounterAnimation({ target: ACHIEVEMENT_STATS.worldRecordDrones });
  const cctvCounter = useCounterAnimation({ target: ACHIEVEMENT_STATS.cctvAppearances });
  const clientsCounter = useCounterAnimation({ target: ACHIEVEMENT_STATS.globalClients });
  const citiesCounter = useCounterAnimation({ target: ACHIEVEMENT_STATS.citiesCovered });

  return (
    <section className="relative min-h-screen flex items-center justify-center hero-bg" data-testid="hero-section">
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://pixabay.com/get/gec74fd6e15492d2e03c88faacf8430a8fdf1bd22c9eef740659df35765dbe33887077ca6bef873e6e62320db8105596ed8a2f1cb40f2f01c2082b259da637457_1280.jpg" 
          alt="Massive drone light show formation" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 video-overlay"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-glow" data-testid="hero-title">
          Drone Light Shows <span className="text-electric">On-Demand</span>
        </h1>
        <p className="text-xl md:text-2xl mb-12 text-gray-200 max-w-3xl mx-auto" data-testid="hero-description">
          {COMPANY_INFO.description}
        </p>
        
        {/* Dual Entrance Design */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {/* Corporate Entrance */}
          <Card className="group relative bg-gradient-to-br from-navy to-black p-8 rounded-2xl border border-electric/30 hover:border-electric transition-all duration-300 transform hover:-translate-y-2" data-testid="corporate-entrance">
            <div className="absolute inset-0 bg-electric/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-electric/20 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Building2 className="w-8 h-8 text-electric" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 text-electric">Corporate Events</h3>
              <p className="text-gray-300 mb-6">Large-scale shows for product launches, festivals, and brand activations</p>
              <Button className="w-full bg-electric text-black hover:bg-electric/90" data-testid="corporate-booking-button">
                Enterprise Booking
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>
          
          {/* Personal Entrance */}
          <Card className="group relative bg-gradient-to-br from-neon-purple/20 to-black p-8 rounded-2xl border border-neon-purple/30 hover:border-neon-purple transition-all duration-300 transform hover:-translate-y-2" data-testid="personal-entrance">
            <div className="absolute inset-0 bg-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-neon-purple/20 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Heart className="w-8 h-8 text-neon-purple" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 text-neon-purple">Personal Shows</h3>
              <p className="text-gray-300 mb-6">Weddings, proposals, birthdays, and private celebrations</p>
              <Button className="w-full bg-neon-purple text-white hover:bg-neon-purple/90" data-testid="personal-booking-button">
                Personal Booking
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>
        </div>
        
        {/* Achievement Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-center" data-testid="achievement-stats">
          <Card className="bg-black/50 backdrop-blur-sm p-4 rounded-xl border border-electric/20">
            <div 
              ref={worldRecordCounter.elementRef}
              className="text-2xl md:text-3xl font-bold text-electric"
              data-testid="stat-world-record"
            >
              {worldRecordCounter.count.toLocaleString()}
            </div>
            <div className="text-sm text-gray-400">World Record Drones</div>
          </Card>
          <Card className="bg-black/50 backdrop-blur-sm p-4 rounded-xl border border-electric/20">
            <div 
              ref={cctvCounter.elementRef}
              className="text-2xl md:text-3xl font-bold text-gold"
              data-testid="stat-cctv"
            >
              {cctvCounter.count}
            </div>
            <div className="text-sm text-gray-400">CCTV Spring Galas</div>
          </Card>
          <Card className="bg-black/50 backdrop-blur-sm p-4 rounded-xl border border-electric/20">
            <div 
              ref={clientsCounter.elementRef}
              className="text-2xl md:text-3xl font-bold text-neon-purple"
              data-testid="stat-clients"
            >
              {clientsCounter.count}+
            </div>
            <div className="text-sm text-gray-400">Global Clients</div>
          </Card>
          <Card className="bg-black/50 backdrop-blur-sm p-4 rounded-xl border border-electric/20">
            <div 
              ref={citiesCounter.elementRef}
              className="text-2xl md:text-3xl font-bold text-electric"
              data-testid="stat-cities"
            >
              {citiesCounter.count}+
            </div>
            <div className="text-sm text-gray-400">Cities Covered</div>
          </Card>
        </div>
      </div>
    </section>
  );
}
