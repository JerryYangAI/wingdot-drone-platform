import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Filter, Grid, List, MapPin, Calendar, Users } from "lucide-react";
import { Link } from "wouter";
import { CaseStudy } from "@shared/schema";
import { EVENT_CATEGORIES } from "@/lib/constants";

export default function Gallery() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("year");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [droneCountFilter, setDroneCountFilter] = useState<string>("all");

  const { data: caseStudies, isLoading } = useQuery<CaseStudy[]>({
    queryKey: ["/api/case-studies"],
  });

  const { data: featuredCases } = useQuery<CaseStudy[]>({
    queryKey: ["/api/case-studies/featured"],
  });

  // Filter and sort case studies
  const filteredCases = caseStudies?.filter(cs => {
    const matchesSearch = cs.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cs.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cs.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || cs.category === selectedCategory;
    
    const matchesDroneCount = droneCountFilter === "all" || 
                             (droneCountFilter === "small" && cs.droneCount < 100) ||
                             (droneCountFilter === "medium" && cs.droneCount >= 100 && cs.droneCount < 1000) ||
                             (droneCountFilter === "large" && cs.droneCount >= 1000);
    
    return matchesSearch && matchesCategory && matchesDroneCount;
  });

  const sortedCases = filteredCases?.sort((a, b) => {
    switch (sortBy) {
      case "year": return b.year - a.year;
      case "drones": return b.droneCount - a.droneCount;
      case "name": return a.title.localeCompare(b.title);
      default: return 0;
    }
  });

  const categoryColors: Record<string, string> = {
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

  return (
    <div className="pt-16" data-testid="gallery-page">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-navy to-black" data-testid="gallery-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6" data-testid="gallery-title">
              Performance <span className="text-electric">Gallery</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="gallery-description">
              Explore our extensive portfolio of drone light shows from around the world
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-4 mb-8" data-testid="gallery-filters">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search performances..."
                  className="bg-black/50 border-gray-600 pl-10 focus:border-electric"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="search-input"
                />
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="bg-black/50 border-gray-600 focus:border-electric" data-testid="category-filter">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {EVENT_CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={droneCountFilter} onValueChange={setDroneCountFilter}>
                <SelectTrigger className="bg-black/50 border-gray-600 focus:border-electric" data-testid="drone-count-filter">
                  <SelectValue placeholder="Drone Count" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sizes</SelectItem>
                  <SelectItem value="small">Under 100 Drones</SelectItem>
                  <SelectItem value="medium">100-1000 Drones</SelectItem>
                  <SelectItem value="large">1000+ Drones</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="bg-black/50 border-gray-600 focus:border-electric" data-testid="sort-filter">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="year">Year (Newest)</SelectItem>
                  <SelectItem value="drones">Drone Count</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <span className="text-gray-400" data-testid="results-count">
                  {sortedCases?.length || 0} performances found
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    data-testid="grid-view-button"
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    data-testid="list-view-button"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-navy/50 mb-12">
              <TabsTrigger value="all" data-testid="tab-all">All Performances</TabsTrigger>
              <TabsTrigger value="featured" data-testid="tab-featured">Featured</TabsTrigger>
              <TabsTrigger value="recent" data-testid="tab-recent">Recent</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              {isLoading ? (
                <div className={`grid ${viewMode === "grid" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"} gap-8`}>
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-navy h-96 rounded-2xl"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={`grid ${viewMode === "grid" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"} gap-8`} data-testid="case-studies-grid">
                  {sortedCases?.map((caseStudy) => (
                    <Link key={caseStudy.id} href={`/case-study/${caseStudy.id}`}>
                      <Card 
                        className={`group relative bg-navy rounded-2xl overflow-hidden border border-electric/20 hover:border-electric transition-all duration-300 transform hover:-translate-y-2 ${
                          viewMode === "list" ? "flex" : ""
                        }`}
                        data-testid={`case-study-card-${caseStudy.id}`}
                      >
                        <img 
                          src={caseStudy.imageUrl} 
                          alt={caseStudy.title}
                          className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                            viewMode === "list" ? "w-64 h-48" : "w-full h-48"
                          }`}
                        />
                        <div className="p-6 flex-1">
                          <div className="flex items-center justify-between mb-4">
                            <Badge className={`${categoryColors[caseStudy.category] || 'bg-gray-500/20 text-gray-500'} font-semibold`}>
                              {caseStudy.category}
                            </Badge>
                            <Badge className="bg-gold/20 text-gold font-bold">
                              {caseStudy.droneCount.toLocaleString()} Drones
                            </Badge>
                          </div>
                          <h3 className="text-xl font-bold mb-2">{caseStudy.title}</h3>
                          <p className="text-gray-400 text-sm mb-4 line-clamp-2">{caseStudy.description}</p>
                          
                          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {caseStudy.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {caseStudy.year}
                            </div>
                          </div>

                          {caseStudy.achievements && caseStudy.achievements.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {caseStudy.achievements.map((achievement, index) => (
                                <Badge 
                                  key={index}
                                  variant="outline" 
                                  className="text-xs"
                                >
                                  {achievement}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="featured">
              <div className={`grid ${viewMode === "grid" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"} gap-8`}>
                {featuredCases?.map((caseStudy) => (
                  <Link key={caseStudy.id} href={`/case-study/${caseStudy.id}`}>
                    <Card 
                      className={`group relative bg-navy rounded-2xl overflow-hidden border border-electric/20 hover:border-electric transition-all duration-300 transform hover:-translate-y-2 ${
                        viewMode === "list" ? "flex" : ""
                      }`}
                      data-testid={`featured-case-${caseStudy.id}`}
                    >
                      <div className="absolute top-4 left-4 z-10">
                        <Badge className="bg-gold text-black font-bold">Featured</Badge>
                      </div>
                      <img 
                        src={caseStudy.imageUrl} 
                        alt={caseStudy.title}
                        className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                          viewMode === "list" ? "w-64 h-48" : "w-full h-48"
                        }`}
                      />
                      <div className="p-6 flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <Badge className={`${categoryColors[caseStudy.category] || 'bg-gray-500/20 text-gray-500'} font-semibold`}>
                            {caseStudy.category}
                          </Badge>
                          <Badge className="bg-gold/20 text-gold font-bold">
                            {caseStudy.droneCount.toLocaleString()} Drones
                          </Badge>
                        </div>
                        <h3 className="text-xl font-bold mb-2">{caseStudy.title}</h3>
                        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{caseStudy.description}</p>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {caseStudy.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {caseStudy.year}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="recent">
              <div className={`grid ${viewMode === "grid" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"} gap-8`}>
                {sortedCases?.filter(cs => cs.year >= 2023).map((caseStudy) => (
                  <Link key={caseStudy.id} href={`/case-study/${caseStudy.id}`}>
                    <Card 
                      className={`group relative bg-navy rounded-2xl overflow-hidden border border-electric/20 hover:border-electric transition-all duration-300 transform hover:-translate-y-2 ${
                        viewMode === "list" ? "flex" : ""
                      }`}
                      data-testid={`recent-case-${caseStudy.id}`}
                    >
                      <img 
                        src={caseStudy.imageUrl} 
                        alt={caseStudy.title}
                        className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                          viewMode === "list" ? "w-64 h-48" : "w-full h-48"
                        }`}
                      />
                      <div className="p-6 flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <Badge className={`${categoryColors[caseStudy.category] || 'bg-gray-500/20 text-gray-500'} font-semibold`}>
                            {caseStudy.category}
                          </Badge>
                          <Badge className="bg-gold/20 text-gold font-bold">
                            {caseStudy.droneCount.toLocaleString()} Drones
                          </Badge>
                        </div>
                        <h3 className="text-xl font-bold mb-2">{caseStudy.title}</h3>
                        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{caseStudy.description}</p>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {caseStudy.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {caseStudy.year}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
