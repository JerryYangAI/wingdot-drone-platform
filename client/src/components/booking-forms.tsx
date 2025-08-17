import { useState } from "react";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertBookingInquirySchema } from "@shared/schema";
import { City } from "@shared/schema";
import { PACKAGE_TYPES, COMPLEXITY_OPTIONS, DURATION_OPTIONS, DRONE_COUNT_OPTIONS } from "@/lib/constants";

const bookingFormSchema = insertBookingInquirySchema.extend({
  type: z.enum(["corporate", "personal"]),
  eventType: z.string().min(1, "Event type is required"),
  city: z.string().min(1, "City is required"),
  date: z.string().min(1, "Date is required"),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

interface BookingFormsProps {
  type: "corporate" | "personal";
}

export default function BookingForms({ type }: BookingFormsProps) {
  const [selectedPackage, setSelectedPackage] = useState<string>("");
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: cities } = useQuery<City[]>({
    queryKey: ["/api/cities/available"],
  });

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      type,
      name: "",
      email: "",
      phone: "",
      company: "",
      eventType: "",
      city: "",
      date: "",
      droneCount: undefined,
      duration: undefined,
      budget: "",
      message: "",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      return apiRequest("POST", "/api/bookings", data);
    },
    onSuccess: () => {
      toast({
        title: "Booking Inquiry Submitted",
        description: "We'll contact you within 24 hours to discuss your requirements.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const priceMutation = useMutation({
    mutationFn: async (params: {
      droneCount: number;
      duration: number;
      complexity: string;
      eventType: string;
    }) => {
      const response = await apiRequest("POST", "/api/calculate-price", params);
      return response.json();
    },
    onSuccess: (data) => {
      setEstimatedPrice(data.price);
    },
  });

  const calculatePrice = () => {
    const droneCount = form.getValues("droneCount");
    const duration = form.getValues("duration");
    const eventType = form.getValues("eventType");
    
    if (droneCount && duration && eventType) {
      priceMutation.mutate({
        droneCount,
        duration,
        complexity: "Text & shapes", // Default complexity
        eventType,
      });
    }
  };

  const onSubmit = (data: BookingFormData) => {
    bookingMutation.mutate(data);
  };

  const getEventTypeOptions = () => {
    if (type === "corporate") {
      return [
        "Product Launch",
        "Brand Activation",
        "Festival",
        "Corporate Anniversary",
        "Marketing Campaign",
        "Sports Event",
        "Cultural Event",
        "Award Ceremony",
      ];
    } else {
      return [
        "Wedding",
        "Proposal",
        "Birthday",
        "Anniversary",
        "Graduation",
        "Baby Shower",
        "Retirement Party",
        "Holiday Celebration",
      ];
    }
  };

  const getPackageOptions = () => {
    if (type === "corporate") {
      return Object.entries(PACKAGE_TYPES.CORPORATE);
    } else {
      return Object.entries(PACKAGE_TYPES.PERSONAL);
    }
  };

  return (
    <div className="space-y-8" data-testid={`booking-form-${type}`}>
      {/* Package Selection */}
      <Card className="bg-navy p-6 rounded-2xl border border-electric/20">
        <h3 className="text-xl font-bold mb-6 text-electric" data-testid="package-selection-title">
          {type === "corporate" ? "Enterprise Packages" : "Personal Packages"}
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {getPackageOptions().map(([key, packageInfo]) => (
            <Card
              key={key}
              className={`p-4 cursor-pointer transition-all duration-300 ${
                selectedPackage === key
                  ? "border-electric bg-electric/10"
                  : "border-gray-600 hover:border-electric/50"
              }`}
              onClick={() => setSelectedPackage(key)}
              data-testid={`package-option-${key}`}
            >
              <h4 className="font-semibold mb-2 capitalize">{key} Package</h4>
              {type === "corporate" ? (
                <div>
                  <p className="text-sm text-gray-400 mb-2">
                    {(packageInfo as any).minDrones}-{(packageInfo as any).maxDrones} Drones
                  </p>
                  <p className="text-lg font-bold text-electric">
                    {(packageInfo as any).basePrice ? `From $${(packageInfo as any).basePrice.toLocaleString()}` : "Custom Quote"}
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-gray-400 mb-2">
                    {(packageInfo as any).drones} Drones • {(packageInfo as any).duration} min
                  </p>
                  <p className="text-lg font-bold text-electric">
                    ${(packageInfo as any).basePrice.toLocaleString()}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>
      </Card>

      {/* Booking Form */}
      <Card className="bg-navy p-6 rounded-2xl border border-electric/20">
        <h3 className="text-xl font-bold mb-6 text-electric" data-testid="booking-form-title">
          {type === "corporate" ? "Enterprise Inquiry" : "Personal Booking"}
        </h3>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name *</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        className="bg-black/50 border-gray-600 focus:border-electric"
                        data-testid="input-name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email *</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="email"
                        className="bg-black/50 border-gray-600 focus:border-electric"
                        data-testid="input-email"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        className="bg-black/50 border-gray-600 focus:border-electric"
                        data-testid="input-phone"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {type === "corporate" && (
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          className="bg-black/50 border-gray-600 focus:border-electric"
                          data-testid="input-company"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="eventType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Event Type *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger 
                          className="bg-black/50 border-gray-600 focus:border-electric"
                          data-testid="select-event-type"
                        >
                          <SelectValue placeholder="Select event type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {getEventTypeOptions().map((eventType) => (
                          <SelectItem key={eventType} value={eventType}>
                            {eventType}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger 
                          className="bg-black/50 border-gray-600 focus:border-electric"
                          data-testid="select-city"
                        >
                          <SelectValue placeholder="Select city" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {cities?.map((city) => (
                          <SelectItem key={city.id} value={city.name}>
                            {city.name}, {city.country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Event Date *</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="date"
                        className="bg-black/50 border-gray-600 focus:border-electric"
                        data-testid="input-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="droneCount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Drone Count</FormLabel>
                    <Select onValueChange={(value) => field.onChange(parseInt(value))}>
                      <FormControl>
                        <SelectTrigger 
                          className="bg-black/50 border-gray-600 focus:border-electric"
                          data-testid="select-drone-count"
                        >
                          <SelectValue placeholder="Select count" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {DRONE_COUNT_OPTIONS.map((count) => (
                          <SelectItem key={count} value={count.toString()}>
                            {count} drones
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Duration (minutes)</FormLabel>
                    <Select onValueChange={(value) => field.onChange(parseInt(value))}>
                      <FormControl>
                        <SelectTrigger 
                          className="bg-black/50 border-gray-600 focus:border-electric"
                          data-testid="select-duration"
                        >
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {DURATION_OPTIONS.map((duration) => (
                          <SelectItem key={duration} value={duration.toString()}>
                            {duration} minutes
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="budget"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Budget Range</FormLabel>
                  <FormControl>
                    <Input 
                      {...field} 
                      placeholder="e.g., $10,000 - $50,000"
                      className="bg-black/50 border-gray-600 focus:border-electric"
                      data-testid="input-budget"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Details</FormLabel>
                  <FormControl>
                    <Textarea 
                      {...field} 
                      rows={4}
                      placeholder="Tell us about your vision, special requirements, or any questions..."
                      className="bg-black/50 border-gray-600 focus:border-electric"
                      data-testid="textarea-message"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Price Estimation */}
            <div className="flex items-center gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={calculatePrice}
                disabled={priceMutation.isPending}
                data-testid="calculate-price-button"
              >
                {priceMutation.isPending ? "Calculating..." : "Get Price Estimate"}
              </Button>
              {estimatedPrice && (
                <div className="text-xl font-bold text-electric" data-testid="estimated-price">
                  Estimated: ${estimatedPrice.toLocaleString()}
                </div>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full bg-electric text-black hover:bg-electric/90 py-3 text-lg font-semibold"
              disabled={bookingMutation.isPending}
              data-testid="submit-booking-button"
            >
              {bookingMutation.isPending ? "Submitting..." : "Submit Inquiry"}
            </Button>
          </form>
        </Form>
      </Card>
    </div>
  );
}
