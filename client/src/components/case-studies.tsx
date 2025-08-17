import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { CaseStudy } from "@shared/schema";

const categoryColors = {
  "Corporate Event": "bg-electric/20 text-electric",
  "Fashion": "bg-neon-purple/20 text-neon-purple",
  "Tourism": "bg-green-500/20 text-green-500",
  "World Record": "bg-gold/20 text-gold",
  "TV Performance": "bg-red-500/20 text-red-500",
  "International Expo": "bg-blue-500/20 text-blue-500",
  "Entertainment": "bg-pink-500/20 text-pink-500",
  "Transportation": "bg-cyan-500/20 text-cyan-500",
  "Brand Campaign": "bg-orange-500/20 text-orange-500",
};

export default function CaseStudies() {
  const { data: caseStudies, isLoading } = useQuery<CaseStudy[]>({
    queryKey: ["/api/case-studies/featured"],
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-black" data-testid="case-studies-loading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-navy h-96 rounded-2xl"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-black" data-testid="case-studies-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6" data-testid="case-studies-title">
            Spectacular <span className="text-electric">Performances</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="case-studies-description">
            From intimate celebrations to world-record breaking displays
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies?.map((caseStudy) => (
            <Card 
              key={caseStudy.id}
              className="group relative bg-navy rounded-2xl overflow-hidden border border-electric/20 hover:border-electric transition-all duration-300 transform hover:-translate-y-2"
              data-testid={`case-study-${caseStudy.id}`}
            >
              <img 
                src={caseStudy.imageUrl} 
                alt={caseStudy.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge 
                    className={`${categoryColors[caseStudy.category as keyof typeof categoryColors] || 'bg-gray-500/20 text-gray-500'} font-semibold`}
                    data-testid={`case-study-category-${caseStudy.id}`}
                  >
                    {caseStudy.category}
                  </Badge>
                  <Badge 
                    className="bg-gold/20 text-gold font-bold"
                    data-testid={`case-study-drone-count-${caseStudy.id}`}
                  >
                    {caseStudy.droneCount} Drones
                  </Badge>
                </div>
                <h3 className="text-xl font-bold mb-2" data-testid={`case-study-title-${caseStudy.id}`}>
                  {caseStudy.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2" data-testid={`case-study-description-${caseStudy.id}`}>
                  {caseStudy.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm" data-testid={`case-study-location-${caseStudy.id}`}>
                    {caseStudy.location}
                  </span>
                  <Link href={`/case-study/${caseStudy.id}`}>
                    <Button 
                      variant="ghost" 
                      className="text-electric hover:text-electric/80 p-0"
                      data-testid={`case-study-details-button-${caseStudy.id}`}
                    >
                      View Details <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                {caseStudy.achievements && caseStudy.achievements.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {caseStudy.achievements.map((achievement, index) => (
                      <Badge 
                        key={index}
                        variant="outline" 
                        className="text-xs"
                        data-testid={`case-study-achievement-${caseStudy.id}-${index}`}
                      >
                        {achievement}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/gallery">
            <Button 
              className="bg-electric text-black hover:bg-electric/90 px-8 py-3"
              data-testid="view-all-cases-button"
            >
              View All 1000+ Cases
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
