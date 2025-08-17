import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Heart, Gift, Calendar, MapPin, Search } from "lucide-react";
import BookingForms from "@/components/booking-forms";
import { City } from "@shared/schema";
import { PACKAGE_TYPES, COMPLEXITY_OPTIONS, DURATION_OPTIONS, DRONE_COUNT_OPTIONS } from "@/lib/constants";

export default function PersonalShows() {
  const [searchCity, setSearchCity] = useState("");
  const [selectedDroneCount, setSelectedDroneCount] = useState<number>(50);
  const [selectedDuration, setSelectedDuration] = useState<number>(5);
  const [selectedComplexity, setSelectedComplexity] = useState<string>("Text & shapes");
  const [estimatedPrice, setEstimatedPrice] = useState<number>(7850);

  const { data: cities } = useQuery<City[]>({
    queryKey: ["/api/cities/available"],
  });

  const filteredCities = cities?.filter(city => 
    city.name.toLowerCase().includes(searchCity.toLowerCase()) ||
    city.country.toLowerCase().includes(searchCity.toLowerCase())
  );

  const personalPackages = [
    {
      type: "Wedding",
      drones: PACKAGE_TYPES.PERSONAL.WEDDING.drones,
      duration: PACKAGE_TYPES.PERSONAL.WEDDING.duration,
      price: PACKAGE_TYPES.PERSONAL.WEDDING.basePrice,
      description: "Hearts, rings, and your initials dancing in the sky",
      features: ["5-minute choreographed show", "Heart formations & initials", "Professional video recording", "Music synchronization"],
      color: "pink-500",
      icon: Heart,
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      type: "Proposal",
      drones: PACKAGE_TYPES.PERSONAL.PROPOSAL.drones,
      duration: PACKAGE_TYPES.PERSONAL.PROPOSAL.duration,
      price: PACKAGE_TYPES.PERSONAL.PROPOSAL.basePrice,
      description: "Pop the question with \"MARRY ME\" in lights",
      features: ["3-minute romantic sequence", "\"MARRY ME\" text formation", "Heart finale", "Surprise timing coordination"],
      color: "red-500",
      icon: Heart,
      image: "https://pixabay.com/get/g7759445bb20c789c05feae7c8e05c56621eccd8e1e2779f1d915d9872542c5cd9f580eb3b36a249f754273a06da403c2566dc24cea12f971af33f7bbdad7b639_1280.jpg"
    },
    {
      type: "Birthday",
      drones: PACKAGE_TYPES.PERSONAL.BIRTHDAY.drones,
      duration: PACKAGE_TYPES.PERSONAL.BIRTHDAY.duration,
      price: PACKAGE_TYPES.PERSONAL.BIRTHDAY.basePrice,
      description: "Age numbers, birthday messages, and celebration patterns",
      features: ["Age number display", "Happy Birthday message", "Colorful celebration patterns", "Custom name option"],
      color: "yellow-500",
      icon: Gift,
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      type: "Anniversary",
      drones: PACKAGE_TYPES.PERSONAL.ANNIVERSARY.drones,
      duration: PACKAGE_TYPES.PERSONAL.ANNIVERSARY.duration,
      price: PACKAGE_TYPES.PERSONAL.ANNIVERSARY.basePrice,
      description: "Celebrate your years together with custom formations",
      features: ["Years together display", "Romantic formations", "Your song synchronization", "Memory lane sequence"],
      color: "electric",
      icon: Calendar,
      image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
  ];

  const updatePrice = () => {
    const basePrice = 5000;
    const dronePrice = selectedDroneCount * 50;
    const durationPrice = selectedDuration * 300;
    
    let complexityMultiplier = 1;
    switch (selectedComplexity) {
      case "Simple patterns": complexityMultiplier = 1; break;
      case "Text & shapes": complexityMultiplier = 1.3; break;
      case "3D formations": complexityMultiplier = 1.6; break;
      case "Complex choreography": complexityMultiplier = 2; break;
    }
    
    const totalPrice = Math.round((basePrice + dronePrice + durationPrice) * complexityMultiplier);
    setEstimatedPrice(totalPrice);
  };

  return (
    <div className="pt-16" data-testid="personal-shows-page">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-neon-purple/20 to-black" data-testid="personal-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6" data-testid="personal-hero-title">
              Personal <span className="text-neon-purple">Celebrations</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="personal-hero-description">
              Make your special moments unforgettable with custom drone light shows designed just for you
            </p>
          </div>
        </div>
      </section>

      <div className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* City Selector */}
            <div className="lg:col-span-1">
              <Card className="bg-navy p-6 rounded-2xl border border-neon-purple/20 sticky top-24" data-testid="city-selector">
                <h3 className="text-xl font-bold mb-6 text-neon-purple">Select Your City</h3>
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      type="text" 
                      placeholder="Search 100+ cities..." 
                      className="bg-black/50 border-gray-600 pl-10 focus:border-neon-purple"
                      value={searchCity}
                      onChange={(e) => setSearchCity(e.target.value)}
                      data-testid="city-search-input"
                    />
                  </div>
                  
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {filteredCities?.slice(0, 10).map((city) => (
                      <div 
                        key={city.id}
                        className="flex items-center justify-between p-3 bg-black/30 rounded-lg hover:bg-black/50 cursor-pointer border border-transparent hover:border-neon-purple/30 transition-all"
                        data-testid={`city-option-${city.name}`}
                      >
                        <div>
                          <span className="font-medium">{city.name}</span>
                          <span className="text-gray-400 text-sm ml-2">{city.country}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {city.leadTime <= 4 ? (
                            <Badge className="bg-green-500/20 text-green-400 text-xs">Available</Badge>
                          ) : (
                            <Badge className="bg-yellow-500/20 text-yellow-400 text-xs">{city.leadTime} weeks</Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full bg-neon-purple text-white hover:bg-neon-purple/90" data-testid="view-all-cities">
                    View All Cities
                  </Button>
                </div>
              </Card>
            </div>
            
            {/* Package Options */}
            <div className="lg:col-span-2">
              <div className="grid md:grid-cols-2 gap-6" data-testid="personal-packages">
                {personalPackages.map((pkg) => {
                  const IconComponent = pkg.icon;
                  return (
                    <Card 
                      key={pkg.type}
                      className={`group bg-gradient-to-br from-${pkg.color}/10 to-black p-6 rounded-2xl border border-${pkg.color}/30 hover:border-${pkg.color} transition-all duration-300 transform hover:-translate-y-2`}
                      data-testid={`package-${pkg.type.toLowerCase()}`}
                    >
                      <img 
                        src={pkg.image} 
                        alt={`${pkg.type} drone show`}
                        className="w-full h-32 object-cover rounded-xl mb-4"
                      />
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xl font-bold">{pkg.type} Package</h4>
                        <Badge className={`bg-${pkg.color}/20 text-${pkg.color} font-bold`}>
                          {pkg.drones} Drones
                        </Badge>
                      </div>
                      <p className="text-gray-400 mb-4">{pkg.description}</p>
                      <div className="text-2xl font-bold text-electric mb-4">
                        ${pkg.price.toLocaleString()}
                      </div>
                      <ul className="text-sm text-gray-400 space-y-1 mb-6">
                        {pkg.features.map((feature, index) => (
                          <li key={index}>• {feature}</li>
                        ))}
                      </ul>
                      <Button 
                        className={`w-full bg-${pkg.color} text-white hover:bg-${pkg.color}/90`}
                        data-testid={`book-${pkg.type.toLowerCase()}-button`}
                      >
                        <IconComponent className="w-4 h-4 mr-2" />
                        Book {pkg.type} Show
                      </Button>
                    </Card>
                  );
                })}
              </div>
              
              {/* Price Calculator */}
              <Card className="mt-8 bg-navy p-6 rounded-2xl border border-neon-purple/20" data-testid="price-calculator">
                <h3 className="text-xl font-bold mb-4 text-neon-purple">Custom Price Calculator</h3>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Drone Count</label>
                    <Select value={selectedDroneCount.toString()} onValueChange={(value) => setSelectedDroneCount(parseInt(value))}>
                      <SelectTrigger 
                        className="bg-black/50 border-gray-600 focus:border-neon-purple"
                        data-testid="calculator-drone-count"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {DRONE_COUNT_OPTIONS.slice(0, 4).map((count) => (
                          <SelectItem key={count} value={count.toString()}>
                            {count} drones
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Duration</label>
                    <Select value={selectedDuration.toString()} onValueChange={(value) => setSelectedDuration(parseInt(value))}>
                      <SelectTrigger 
                        className="bg-black/50 border-gray-600 focus:border-neon-purple"
                        data-testid="calculator-duration"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {DURATION_OPTIONS.map((duration) => (
                          <SelectItem key={duration} value={duration.toString()}>
                            {duration} minutes
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Complexity</label>
                    <Select value={selectedComplexity} onValueChange={setSelectedComplexity}>
                      <SelectTrigger 
                        className="bg-black/50 border-gray-600 focus:border-neon-purple"
                        data-testid="calculator-complexity"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {COMPLEXITY_OPTIONS.map((complexity) => (
                          <SelectItem key={complexity} value={complexity}>
                            {complexity}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-black/30 rounded-lg">
                  <span className="text-lg">Estimated Price:</span>
                  <span className="text-2xl font-bold text-neon-purple" data-testid="calculated-price">
                    ${estimatedPrice.toLocaleString()}
                  </span>
                </div>
                
                <Button 
                  className="w-full mt-4 bg-neon-purple text-white hover:bg-neon-purple/90"
                  onClick={updatePrice}
                  data-testid="update-price-button"
                >
                  Update Price
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Section */}
      <section className="py-20 bg-navy" data-testid="personal-booking-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold mb-6" data-testid="booking-title">
              Book Your <span className="text-neon-purple">Personal Show</span>
            </h2>
            <p className="text-xl text-gray-300">
              Tell us about your special moment and we'll make it magical
            </p>
          </div>

          <BookingForms type="personal" />
        </div>
      </section>
    </div>
  );
}
