import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingInquirySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Case Studies
  app.get("/api/case-studies", async (req, res) => {
    try {
      const caseStudies = await storage.getCaseStudies();
      res.json(caseStudies);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch case studies" });
    }
  });

  app.get("/api/case-studies/featured", async (req, res) => {
    try {
      const caseStudies = await storage.getFeaturedCaseStudies();
      res.json(caseStudies);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured case studies" });
    }
  });

  app.get("/api/case-studies/:id", async (req, res) => {
    try {
      const caseStudy = await storage.getCaseStudyById(req.params.id);
      if (!caseStudy) {
        return res.status(404).json({ error: "Case study not found" });
      }
      res.json(caseStudy);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch case study" });
    }
  });

  app.get("/api/case-studies/category/:category", async (req, res) => {
    try {
      const caseStudies = await storage.getCaseStudiesByCategory(req.params.category);
      res.json(caseStudies);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch case studies by category" });
    }
  });

  // Achievements
  app.get("/api/achievements", async (req, res) => {
    try {
      const achievements = await storage.getAchievements();
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch achievements" });
    }
  });

  app.get("/api/achievements/featured", async (req, res) => {
    try {
      const achievements = await storage.getFeaturedAchievements();
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured achievements" });
    }
  });

  // Testimonials
  app.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getTestimonials();
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch testimonials" });
    }
  });

  app.get("/api/testimonials/featured", async (req, res) => {
    try {
      const testimonials = await storage.getFeaturedTestimonials();
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured testimonials" });
    }
  });

  // Cities
  app.get("/api/cities", async (req, res) => {
    try {
      const cities = await storage.getCities();
      res.json(cities);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cities" });
    }
  });

  app.get("/api/cities/available", async (req, res) => {
    try {
      const cities = await storage.getAvailableCities();
      res.json(cities);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch available cities" });
    }
  });

  // Booking Inquiries
  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingInquirySchema.parse(req.body);
      const booking = await storage.createBookingInquiry(validatedData);
      res.status(201).json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create booking inquiry" });
    }
  });

  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getBookingInquiries();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch booking inquiries" });
    }
  });

  app.patch("/api/bookings/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      
      const updatedBooking = await storage.updateBookingInquiryStatus(req.params.id, status);
      if (!updatedBooking) {
        return res.status(404).json({ error: "Booking inquiry not found" });
      }
      
      res.json(updatedBooking);
    } catch (error) {
      res.status(500).json({ error: "Failed to update booking status" });
    }
  });

  // Price calculation endpoint
  app.post("/api/calculate-price", async (req, res) => {
    try {
      const { droneCount, duration, complexity, eventType } = req.body;
      
      // Price calculation logic
      let basePrice = 5000;
      let dronePrice = droneCount * 50;
      let durationPrice = duration * 300;
      let complexityMultiplier = 1;
      
      switch (complexity) {
        case "Simple patterns":
          complexityMultiplier = 1;
          break;
        case "Text & shapes":
          complexityMultiplier = 1.3;
          break;
        case "3D formations":
          complexityMultiplier = 1.6;
          break;
        case "Complex choreography":
          complexityMultiplier = 2;
          break;
      }
      
      // Event type adjustments
      if (eventType === "Wedding" || eventType === "Proposal") {
        basePrice += 1000; // Premium for personal events
      }
      
      const totalPrice = Math.round((basePrice + dronePrice + durationPrice) * complexityMultiplier);
      
      res.json({ 
        price: totalPrice,
        breakdown: {
          basePrice,
          dronePrice,
          durationPrice,
          complexityMultiplier,
          totalPrice
        }
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to calculate price" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
