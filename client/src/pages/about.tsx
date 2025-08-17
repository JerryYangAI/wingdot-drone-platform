import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Globe, Shield, Leaf, Award, Users, Zap, CheckCircle, ArrowRight } from "lucide-react";
import { COMPANY_INFO, ACHIEVEMENT_STATS } from "@/lib/constants";
import { useCounterAnimation } from "@/hooks/use-counter-animation";

export default function About() {
  const foundedCounter = useCounterAnimation({ target: COMPANY_INFO.founded });
  const performancesCounter = useCounterAnimation({ target: ACHIEVEMENT_STATS.totalPerformances });

  const companyValues = [
    {
      icon: Globe,
      title: "Global Network",
      description: "Operations in 100+ cities across 6 continents with local certified teams ensuring seamless execution worldwide.",
      color: "text-electric"
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Zero incidents across 10,000+ performances with comprehensive insurance coverage and certified pilots.",
      color: "text-gold"
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Zero emissions alternative to fireworks with no noise pollution, debris, or environmental impact.",
      color: "text-neon-purple"
    },
  ];

  const milestones = [
    {
      year: "2019",
      title: "Company Founded",
      description: "WindDot established with a vision to make drone light shows accessible globally"
    },
    {
      year: "2020",
      title: "Dubai World Expo",
      description: "Selected as official drone performance partner for China Pavilion"
    },
    {
      year: "2020-2025",
      title: "6 Years CCTV Spring Festival",
      description: "Only company featured 6 consecutive times on China's most-watched TV event"
    },
    {
      year: "2024",
      title: "Guinness World Record",
      description: "Set dual world records with 10,197 drones controlled by single computer"
    },
  ];

  const teamMembers = [
    {
      name: "Dr. Alex Chen",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      description: "Former aerospace engineer with 15+ years in autonomous systems"
    },
    {
      name: "Sarah Kim",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b169?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      description: "Led development of proprietary drone control algorithms"
    },
    {
      name: "Michael Rodriguez",
      role: "Creative Director",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      description: "Award-winning choreographer with 20+ years in entertainment"
    },
    {
      name: "Lisa Zhang",
      role: "Global Operations",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      description: "Manages worldwide network of certified drone teams"
    },
  ];

  const certifications = [
    "FAA Part 107 Certified",
    "EASA Certified",
    "CAAC Approved",
    "ISO 9001 Quality Management",
    "ISO 14001 Environmental",
    "Comprehensive Liability Insurance",
  ];

  return (
    <div className="pt-16" data-testid="about-page">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-navy to-black" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6" data-testid="about-title">
                About <span className="text-electric">WindDot</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8" data-testid="about-description">
                Leading the global drone entertainment revolution with innovative technology and spectacular performances that light up the sky.
              </p>
              
              <div className="space-y-6 mb-8">
                {companyValues.map((value, index) => {
                  const IconComponent = value.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4" data-testid={`company-value-${index}`}>
                      <div className="w-6 h-6 bg-electric rounded-full flex items-center justify-center mt-1">
                        <span className="text-black text-xs font-bold">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className={`text-lg font-semibold mb-1 ${value.color}`}>{value.title}</h4>
                        <p className="text-gray-400">{value.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <Card className="text-center p-4 bg-black/30 rounded-xl">
                  <div 
                    ref={foundedCounter.elementRef}
                    className="text-3xl font-bold text-electric mb-2"
                    data-testid="founded-year"
                  >
                    {foundedCounter.count}
                  </div>
                  <div className="text-gray-400">Founded</div>
                </Card>
                <Card className="text-center p-4 bg-black/30 rounded-xl">
                  <div 
                    ref={performancesCounter.elementRef}
                    className="text-3xl font-bold text-gold mb-2"
                    data-testid="total-performances"
                  >
                    {performancesCounter.count.toLocaleString()}+
                  </div>
                  <div className="text-gray-400">Performances</div>
                </Card>
              </div>
            </div>
            
            <div className="space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="WindDot team of drone experts" 
                className="rounded-2xl shadow-2xl"
                data-testid="team-image"
              />
              
              <Card className="bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-electric/20">
                <h3 className="text-xl font-bold mb-4 text-electric">Our Mission</h3>
                <p className="text-gray-300">
                  To make spectacular drone light shows accessible to everyone, everywhere. From the grandest corporate celebrations to the most intimate personal moments, we believe every story deserves to be told in lights.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-black" data-testid="company-timeline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6" data-testid="timeline-title">
              Our <span className="text-electric">Journey</span>
            </h2>
            <p className="text-xl text-gray-300">Key milestones in our path to global leadership</p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-electric/30"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`} data-testid={`milestone-${index}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    <Card className="bg-navy p-6 rounded-2xl border border-electric/20">
                      <div className="flex items-center mb-4">
                        <Badge className="bg-electric/20 text-electric font-bold text-lg px-4 py-2">
                          {milestone.year}
                        </Badge>
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-electric">{milestone.title}</h3>
                      <p className="text-gray-300">{milestone.description}</p>
                    </Card>
                  </div>
                  
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-electric rounded-full border-4 border-black"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-navy" data-testid="team-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6" data-testid="team-title">
              Leadership <span className="text-electric">Team</span>
            </h2>
            <p className="text-xl text-gray-300">Meet the visionaries behind WindDot's success</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card 
                key={index}
                className="bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-electric/20 text-center group hover:border-electric transition-all"
                data-testid={`team-member-${index}`}
              >
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold mb-2 text-electric">{member.name}</h3>
                <p className="text-gold font-semibold mb-3">{member.role}</p>
                <p className="text-gray-400 text-sm">{member.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Innovation */}
      <section className="py-20 bg-black" data-testid="innovation-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6" data-testid="innovation-title">
                Technology & <span className="text-electric">Innovation</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Our proprietary technology stack enables unprecedented scale and precision in drone light shows.
              </p>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-electric mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Proprietary Control Algorithms</h4>
                    <p className="text-gray-400">Advanced AI-powered systems for precise formation control</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Zap className="w-6 h-6 text-electric mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Real-time Safety Monitoring</h4>
                    <p className="text-gray-400">Continuous monitoring with automatic emergency protocols</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Award className="w-6 h-6 text-electric mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold mb-1">World Record Technology</h4>
                    <p className="text-gray-400">Proven capability to control 10,000+ drones simultaneously</p>
                  </div>
                </div>
              </div>
              
              <Button className="bg-electric text-black hover:bg-electric/90 px-8 py-3">
                Learn More About Our Technology
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            
            <div>
              <img 
                src="https://pixabay.com/get/g4e16ea2881e86f6f3fbf90b768e8f5a565590112719fd939430cd57733feef852a94c2ed82ca881f925e245edb6fe09d4802132fdd8c260a63ba58f5025a2d06_1280.jpg" 
                alt="Advanced drone control technology" 
                className="rounded-2xl shadow-2xl"
                data-testid="technology-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Compliance */}
      <section className="py-20 bg-navy" data-testid="certifications-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6" data-testid="certifications-title">
              Certifications & <span className="text-electric">Compliance</span>
            </h2>
            <p className="text-xl text-gray-300">
              Fully certified and compliant with global aviation authorities
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card 
                key={index}
                className="bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-electric/20 text-center group hover:border-electric transition-all"
                data-testid={`certification-${index}`}
              >
                <CheckCircle className="w-12 h-12 text-electric mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-electric">{cert}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-electric/20 to-neon-purple/20 relative overflow-hidden" data-testid="about-cta">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6" data-testid="cta-title">
            Join Our <span className="text-electric">Journey</span>
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Ready to create something spectacular? Let's light up the sky together.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              className="bg-electric text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-electric/90"
              data-testid="contact-us-button"
            >
              Contact Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black"
              data-testid="careers-button"
            >
              View Careers
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
