import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Tv, Award, Users } from "lucide-react";
import { Achievement } from "@shared/schema";

const achievementIcons = {
  world_record: Trophy,
  tv_appearance: Tv,
  partnership: Award,
  milestone: Users,
};

const achievementColors = {
  world_record: "border-gold/30 hover:border-gold",
  tv_appearance: "border-red-500/30 hover:border-red-500",
  partnership: "border-electric/30 hover:border-electric",
  milestone: "border-neon-purple/30 hover:border-neon-purple",
};

export default function Achievements() {
  const { data: achievements, isLoading } = useQuery<Achievement[]>({
    queryKey: ["/api/achievements/featured"],
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-navy" data-testid="achievements-loading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-black/50 h-64 rounded-2xl"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-navy" data-testid="achievements-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6" data-testid="achievements-title">
            Global Recognition & <span className="text-electric">World Records</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="achievements-description">
            Industry-leading drone performances trusted by major brands and featured on international stages
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {achievements?.map((achievement) => {
            const IconComponent = achievementIcons[achievement.type as keyof typeof achievementIcons] || Award;
            const colorClass = achievementColors[achievement.type as keyof typeof achievementColors] || "border-electric/30 hover:border-electric";
            
            return (
              <Card 
                key={achievement.id}
                className={`group bg-gradient-to-br from-black/50 to-black p-6 rounded-2xl border transition-all duration-300 transform hover:-translate-y-2 ${colorClass}`}
                data-testid={`achievement-${achievement.id}`}
              >
                <img 
                  src={achievement.imageUrl} 
                  alt={achievement.title}
                  className="w-full h-48 object-cover rounded-xl mb-4"
                />
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 bg-electric/20 rounded-full flex items-center justify-center mr-3">
                    <IconComponent className="w-4 h-4 text-electric" />
                  </div>
                  <Badge variant="outline" className="text-electric border-electric/30">
                    {achievement.badge}
                  </Badge>
                </div>
                <h3 className="text-xl font-bold mb-2" data-testid={`achievement-title-${achievement.id}`}>
                  {achievement.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4" data-testid={`achievement-description-${achievement.id}`}>
                  {achievement.description}
                </p>
                {achievement.droneCount && (
                  <div className="text-electric font-bold mb-2" data-testid={`achievement-drone-count-${achievement.id}`}>
                    {achievement.droneCount.toLocaleString()} Drones
                  </div>
                )}
                <div className="text-sm text-gray-500" data-testid={`achievement-date-${achievement.id}`}>
                  {achievement.date}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
