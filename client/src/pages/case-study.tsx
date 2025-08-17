import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, MapPin, Calendar, Users, Zap, Award, Share2 } from "lucide-react";
import { Link } from "wouter";
import { CaseStudy } from "@shared/schema";

export default function CaseStudyPage() {
  const { id } = useParams<{ id: string }>();
  
  const { data: caseStudy, isLoading, error } = useQuery<CaseStudy>({
    queryKey: ["/api/case-studies", id],
  });

  const { data: relatedCases } = useQuery<CaseStudy[]>({
    queryKey: ["/api/case-studies/category", caseStudy?.category],
    enabled: !!caseStudy?.category,
  });

  if (isLoading) {
    return (
      <div className="pt-16 min-h-screen bg-black flex items-center justify-center" data-testid="case-study-loading">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-electric border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-400">Loading case study...</p>
        </div>
      </div>
    );
  }

  if (error || !caseStudy) {
    return (
      <div className="pt-16 min-h-screen bg-black flex items-center justify-center" data-testid="case-study-error">
        <Card className="max-w-md mx-4 p-8 bg-navy border border-red-500/30 text-center">
          <h1 className="text-2xl font-bold text-red-500 mb-4">Case Study Not Found</h1>
          <p className="text-gray-400 mb-6">The case study you're looking for doesn't exist or has been removed.</p>
          <Link href="/gallery">
            <Button className="bg-electric text-black hover:bg-electric/90">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Gallery
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  const categoryColors: Record<string, string> = {
    "Corporate Event": "bg-electric/20 text-electric border-electric/30",
    "Fashion": "bg-neon-purple/20 text-neon-purple border-neon-purple/30",
    "Tourism": "bg-green-500/20 text-green-500 border-green-500/30",
    "World Record": "bg-gold/20 text-gold border-gold/30",
    "TV Performance": "bg-red-500/20 text-red-500 border-red-500/30",
    "International Expo": "bg-blue-500/20 text-blue-500 border-blue-500/30",
    "Entertainment": "bg-pink-500/20 text-pink-500 border-pink-500/30",
    "Transportation": "bg-cyan-500/20 text-cyan-500 border-cyan-500/30",
    "Brand Campaign": "bg-orange-500/20 text-orange-500 border-orange-500/30",
  };

  const filteredRelatedCases = relatedCases?.filter(cs => cs.id !== caseStudy.id).slice(0, 3);

  return (
    <div className="pt-16" data-testid="case-study-page">
      {/* Hero Section */}
      <section className="relative py-20 bg-black" data-testid="case-study-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Navigation */}
          <div className="mb-8">
            <Link href="/gallery">
              <Button variant="ghost" className="text-electric hover:text-electric/80" data-testid="back-to-gallery">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Gallery
              </Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <Badge className={`${categoryColors[caseStudy.category] || 'bg-gray-500/20 text-gray-500 border-gray-500/30'} font-semibold border px-4 py-2`}>
                  {caseStudy.category}
                </Badge>
                {caseStudy.featured && (
                  <Badge className="bg-gold/20 text-gold border-gold/30 font-bold border px-4 py-2">
                    Featured
                  </Badge>
                )}
              </div>

              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6" data-testid="case-study-title">
                {caseStudy.title}
              </h1>

              <div className="flex items-center gap-6 text-lg text-gray-300 mb-8">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-electric" />
                  <span data-testid="case-study-location">{caseStudy.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-electric" />
                  <span data-testid="case-study-year">{caseStudy.year}</span>
                </div>
              </div>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed" data-testid="case-study-description">
                {caseStudy.description}
              </p>

              <div className="flex flex-wrap gap-4">
                <Button className="bg-electric text-black hover:bg-electric/90" data-testid="book-similar-button">
                  Book Similar Show
                </Button>
                <Button variant="outline" className="border-electric text-electric hover:bg-electric/10" data-testid="share-button">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            <div>
              <img 
                src={caseStudy.imageUrl} 
                alt={caseStudy.title}
                className="w-full rounded-2xl shadow-2xl"
                data-testid="case-study-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Performance Details */}
      <section className="py-20 bg-navy" data-testid="performance-details">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12 text-center" data-testid="details-title">
            Performance <span className="text-electric">Details</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-electric/20 text-center">
              <Users className="w-12 h-12 text-electric mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Drone Count</h3>
              <p className="text-3xl font-bold text-electric" data-testid="drone-count-detail">
                {caseStudy.droneCount.toLocaleString()}
              </p>
              <p className="text-gray-400 mt-2">Individual drones</p>
            </Card>

            <Card className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-electric/20 text-center">
              <Zap className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Client</h3>
              <p className="text-2xl font-bold text-gold" data-testid="client-detail">
                {caseStudy.client}
              </p>
              <p className="text-gray-400 mt-2">Trusted partner</p>
            </Card>

            <Card className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-electric/20 text-center">
              <Award className="w-12 h-12 text-neon-purple mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Category</h3>
              <p className="text-2xl font-bold text-neon-purple" data-testid="category-detail">
                {caseStudy.category}
              </p>
              <p className="text-gray-400 mt-2">Event type</p>
            </Card>
          </div>

          {/* Achievements */}
          {caseStudy.achievements && caseStudy.achievements.length > 0 && (
            <div className="mb-16" data-testid="achievements-section">
              <h3 className="text-2xl font-bold mb-6 text-center">Achievements & Recognition</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {caseStudy.achievements.map((achievement, index) => (
                  <Badge 
                    key={index}
                    className="bg-gold/20 text-gold border-gold/30 border px-6 py-3 text-lg font-semibold"
                    data-testid={`achievement-${index}`}
                  >
                    <Award className="w-4 h-4 mr-2" />
                    {achievement}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Technical Specifications */}
          <Card className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-electric/20">
            <h3 className="text-2xl font-bold mb-6 text-electric">Technical Specifications</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4">Performance Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Drones:</span>
                    <span className="font-semibold">{caseStudy.droneCount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Formation Precision:</span>
                    <span className="font-semibold">±10cm GPS accuracy</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Color Range:</span>
                    <span className="font-semibold">16.7M colors per drone</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Safety Systems:</span>
                    <span className="font-semibold">AI collision avoidance</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Event Details</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Location:</span>
                    <span className="font-semibold">{caseStudy.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Year:</span>
                    <span className="font-semibold">{caseStudy.year}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Client:</span>
                    <span className="font-semibold">{caseStudy.client}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Category:</span>
                    <span className="font-semibold">{caseStudy.category}</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Related Cases */}
      {filteredRelatedCases && filteredRelatedCases.length > 0 && (
        <section className="py-20 bg-black" data-testid="related-cases">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-12 text-center" data-testid="related-title">
              Related <span className="text-electric">Performances</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {filteredRelatedCases.map((relatedCase) => (
                <Link key={relatedCase.id} href={`/case-study/${relatedCase.id}`}>
                  <Card 
                    className="group relative bg-navy rounded-2xl overflow-hidden border border-electric/20 hover:border-electric transition-all duration-300 transform hover:-translate-y-2"
                    data-testid={`related-case-${relatedCase.id}`}
                  >
                    <img 
                      src={relatedCase.imageUrl} 
                      alt={relatedCase.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Badge className={`${categoryColors[relatedCase.category] || 'bg-gray-500/20 text-gray-500'} font-semibold`}>
                          {relatedCase.category}
                        </Badge>
                        <Badge className="bg-gold/20 text-gold font-bold">
                          {relatedCase.droneCount.toLocaleString()}
                        </Badge>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{relatedCase.title}</h3>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{relatedCase.description}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{relatedCase.location}</span>
                        <span>{relatedCase.year}</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/gallery">
                <Button 
                  className="bg-electric text-black hover:bg-electric/90 px-8 py-3"
                  data-testid="view-all-gallery"
                >
                  View All Performances
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
