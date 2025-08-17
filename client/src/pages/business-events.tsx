import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, ArrowRight, Building2, Calendar, Users, Trophy } from "lucide-react";
import BookingForms from "@/components/booking-forms";
import { CaseStudy } from "@shared/schema";
import { PACKAGE_TYPES } from "@/lib/constants";

export default function BusinessEvents() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: corporateCases, isLoading } = useQuery<CaseStudy[]>({
    queryKey: ["/api/case-studies"],
  });

  const corporateCategories = ["all", "Corporate Event", "World Record", "TV Performance", "International Expo", "Brand Campaign"];

  const filteredCases = corporateCases?.filter(cs => 
    selectedCategory === "all" || cs.category === selectedCategory
  );

  const features = [
    {
      icon: Building2,
      title: "Custom Brand Integration",
      description: "3D logos, product reveals, and synchronized brand storytelling"
    },
    {
      icon: CheckCircle,
      title: "Global Compliance",
      description: "All permits, aviation approvals, and safety certifications handled"
    },
    {
      icon: Users,
      title: "Multi-Media Integration",
      description: "Coordinate with fireworks, music, and stage productions"
    },
    {
      icon: Trophy,
      title: "World-Class Execution",
      description: "Proven track record with Fortune 500 companies and global events"
    },
  ];

  return (
    <div className="pt-16" data-testid="business-events-page">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-navy to-black" data-testid="business-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6" data-testid="business-hero-title">
                Enterprise <span className="text-electric">Solutions</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8" data-testid="business-hero-description">
                Scale your brand impact with drone shows from 50 to 10,000+ drones. Perfect for product launches, festivals, and corporate celebrations.
              </p>
              
              <div className="space-y-6 mb-8">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4" data-testid={`business-feature-${index}`}>
                      <div className="w-6 h-6 bg-electric rounded-full flex items-center justify-center mt-1">
                        <IconComponent className="w-3 h-3 text-black" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-1 text-electric">{feature.title}</h4>
                        <p className="text-gray-400">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <Button 
                className="bg-electric text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-electric/90 animate-pulse-glow"
                data-testid="enterprise-quote-button"
              >
                Get Enterprise Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            
            <div className="space-y-6">
              {/* Package Cards */}
              <Card className="bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-electric/20">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-bold">Launch Package</h4>
                  <Badge className="bg-electric/20 text-electric font-bold">
                    {PACKAGE_TYPES.CORPORATE.LAUNCH.minDrones}-{PACKAGE_TYPES.CORPORATE.LAUNCH.maxDrones} Drones
                  </Badge>
                </div>
                <p className="text-gray-400 mb-4">Perfect for product launches and intimate corporate events</p>
                <div className="text-2xl font-bold text-electric">
                  From ${PACKAGE_TYPES.CORPORATE.LAUNCH.basePrice.toLocaleString()}
                </div>
              </Card>
              
              <Card className="bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-gold/20">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-bold">Festival Package</h4>
                  <Badge className="bg-gold/20 text-gold font-bold">
                    {PACKAGE_TYPES.CORPORATE.FESTIVAL.minDrones}-{PACKAGE_TYPES.CORPORATE.FESTIVAL.maxDrones} Drones
                  </Badge>
                </div>
                <p className="text-gray-400 mb-4">Large festivals, brand activations, and major announcements</p>
                <div className="text-2xl font-bold text-gold">
                  From ${PACKAGE_TYPES.CORPORATE.FESTIVAL.basePrice.toLocaleString()}
                </div>
              </Card>
              
              <Card className="bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-neon-purple/20">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-bold">Spectacular Package</h4>
                  <Badge className="bg-neon-purple/20 text-neon-purple font-bold">
                    {PACKAGE_TYPES.CORPORATE.SPECTACULAR.minDrones}+ Drones
                  </Badge>
                </div>
                <p className="text-gray-400 mb-4">World-class shows for major brand campaigns and celebrations</p>
                <div className="text-2xl font-bold text-neon-purple">Custom Quote</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Case Studies */}
      <section className="py-20 bg-black" data-testid="corporate-cases-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6" data-testid="corporate-cases-title">
              Enterprise <span className="text-electric">Showcase</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Trusted by Fortune 500 companies and featured on global stages
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-4 justify-center mb-12" data-testid="category-filter">
            {corporateCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`${
                  selectedCategory === category 
                    ? "bg-electric text-black" 
                    : "border-electric/30 text-electric hover:bg-electric/10"
                }`}
                onClick={() => setSelectedCategory(category)}
                data-testid={`category-filter-${category}`}
              >
                {category === "all" ? "All Projects" : category}
              </Button>
            ))}
          </div>

          {/* Case Studies Grid */}
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-navy h-96 rounded-2xl"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCases?.map((caseStudy) => (
                <Card 
                  key={caseStudy.id}
                  className="group relative bg-navy rounded-2xl overflow-hidden border border-electric/20 hover:border-electric transition-all duration-300 transform hover:-translate-y-2"
                  data-testid={`corporate-case-${caseStudy.id}`}
                >
                  <img 
                    src={caseStudy.imageUrl} 
                    alt={caseStudy.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Badge className="bg-electric/20 text-electric font-semibold">
                        {caseStudy.category}
                      </Badge>
                      <Badge className="bg-gold/20 text-gold font-bold">
                        {caseStudy.droneCount.toLocaleString()} Drones
                      </Badge>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{caseStudy.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{caseStudy.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">{caseStudy.location}</span>
                      <span className="text-electric text-sm font-semibold">{caseStudy.year}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20 bg-navy" data-testid="business-booking-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold mb-6" data-testid="booking-section-title">
              Start Your <span className="text-electric">Enterprise Project</span>
            </h2>
            <p className="text-xl text-gray-300">
              Tell us about your vision and we'll create a custom proposal
            </p>
          </div>

          <Tabs defaultValue="inquiry" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-black/50">
              <TabsTrigger value="inquiry" data-testid="tab-inquiry">Project Inquiry</TabsTrigger>
              <TabsTrigger value="quote" data-testid="tab-quote">Request Quote</TabsTrigger>
            </TabsList>
            <TabsContent value="inquiry" className="mt-8">
              <BookingForms type="corporate" />
            </TabsContent>
            <TabsContent value="quote" className="mt-8">
              <Card className="bg-black/50 p-8 rounded-2xl border border-electric/20 text-center">
                <Calendar className="w-16 h-16 text-electric mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-4">Schedule a Consultation</h3>
                <p className="text-gray-300 mb-6">
                  Book a 30-minute call with our enterprise team to discuss your requirements and receive a detailed proposal.
                </p>
                <Button className="bg-electric text-black hover:bg-electric/90 px-8 py-3">
                  Schedule Call
                </Button>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
