import { Card } from "@/components/ui/card";
import { CheckCircle, Zap, Signal, Palette } from "lucide-react";

export default function Technology() {
  const techSpecs = [
    {
      icon: CheckCircle,
      title: "GPS Precision",
      value: "±10cm",
      description: "Centimeter-level positioning accuracy for perfect formations",
      color: "text-electric",
    },
    {
      icon: Zap,
      title: "Flight Time",
      value: "20min",
      description: "Extended battery life for complex performances",
      color: "text-gold",
    },
    {
      icon: Signal,
      title: "Communication Range",
      value: "10km",
      description: "Long-range control for large venue performances",
      color: "text-neon-purple",
    },
  ];

  const features = [
    {
      icon: CheckCircle,
      title: "Single Computer Control",
      description: "World record: 10,197 drones controlled by one system with microsecond precision"
    },
    {
      icon: Zap,
      title: "Real-time Safety Monitoring",
      description: "AI-powered collision avoidance and weather adaptation systems"
    },
    {
      icon: Palette,
      title: "HD LED Technology",
      description: "16.7 million colors per drone with 1000 nits brightness for daylight visibility"
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-black to-navy" data-testid="technology-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6" data-testid="technology-title">
            Advanced <span className="text-electric">Technology</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="technology-description">
            Cutting-edge drone technology ensuring safety, precision, and breathtaking performances
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <img 
              src="https://pixabay.com/get/g4e16ea2881e86f6f3fbf90b768e8f5a565590112719fd939430cd57733feef852a94c2ed82ca881f925e245edb6fe09d4802132fdd8c260a63ba58f5025a2d06_1280.jpg" 
              alt="Advanced drone control technology" 
              className="rounded-2xl shadow-2xl"
              data-testid="technology-image"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold mb-6" data-testid="control-system-title">
              Proprietary Control System
            </h3>
            <div className="space-y-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-4" data-testid={`technology-feature-${index}`}>
                    <div className="w-12 h-12 bg-electric/20 rounded-xl flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-electric" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-2 text-electric">{feature.title}</h4>
                      <p className="text-gray-400">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        {/* Tech Specs Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {techSpecs.map((spec, index) => {
            const IconComponent = spec.icon;
            return (
              <Card 
                key={index}
                className="bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-electric/20 text-center"
                data-testid={`tech-spec-${index}`}
              >
                <div className="w-16 h-16 bg-electric/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className={`w-8 h-8 ${spec.color}`} />
                </div>
                <h4 className="text-xl font-bold mb-2" data-testid={`spec-title-${index}`}>
                  {spec.title}
                </h4>
                <p className={`text-3xl font-bold mb-2 ${spec.color}`} data-testid={`spec-value-${index}`}>
                  {spec.value}
                </p>
                <p className="text-gray-400" data-testid={`spec-description-${index}`}>
                  {spec.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
