import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Testimonial } from "@shared/schema";

export default function Testimonials() {
  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials/featured"],
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-black" data-testid="testimonials-loading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-navy h-64 rounded-2xl"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-black" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6" data-testid="testimonials-title">
            Client <span className="text-electric">Testimonials</span>
          </h2>
          <p className="text-xl text-gray-300" data-testid="testimonials-description">
            Trusted by 1000+ clients worldwide
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials?.map((testimonial) => (
            <Card 
              key={testimonial.id}
              className="bg-navy p-6 rounded-2xl border border-electric/20"
              data-testid={`testimonial-${testimonial.id}`}
            >
              <div className="flex items-center mb-4">
                {testimonial.imageUrl && (
                  <img 
                    src={testimonial.imageUrl} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                    data-testid={`testimonial-avatar-${testimonial.id}`}
                  />
                )}
                <div className="ml-4">
                  <h4 className="font-semibold" data-testid={`testimonial-name-${testimonial.id}`}>
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-400" data-testid={`testimonial-title-${testimonial.id}`}>
                    {testimonial.title}
                    {testimonial.company && `, ${testimonial.company}`}
                  </p>
                </div>
              </div>
              
              <p className="text-gray-300 mb-4" data-testid={`testimonial-content-${testimonial.id}`}>
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex text-gold" data-testid={`testimonial-rating-${testimonial.id}`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                {testimonial.eventType && (
                  <span className="text-xs text-gray-500" data-testid={`testimonial-event-type-${testimonial.id}`}>
                    {testimonial.eventType}
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
