import { type User, type InsertUser, type CaseStudy, type InsertCaseStudy, type Achievement, type InsertAchievement, type BookingInquiry, type InsertBookingInquiry, type Testimonial, type InsertTestimonial, type City, type InsertCity } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods (legacy)
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Case Study methods
  getCaseStudies(): Promise<CaseStudy[]>;
  getFeaturedCaseStudies(): Promise<CaseStudy[]>;
  getCaseStudyById(id: string): Promise<CaseStudy | undefined>;
  getCaseStudiesByCategory(category: string): Promise<CaseStudy[]>;
  createCaseStudy(caseStudy: InsertCaseStudy): Promise<CaseStudy>;
  
  // Achievement methods
  getAchievements(): Promise<Achievement[]>;
  getFeaturedAchievements(): Promise<Achievement[]>;
  getAchievementById(id: string): Promise<Achievement | undefined>;
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;
  
  // Booking methods
  getBookingInquiries(): Promise<BookingInquiry[]>;
  getBookingInquiryById(id: string): Promise<BookingInquiry | undefined>;
  createBookingInquiry(inquiry: InsertBookingInquiry): Promise<BookingInquiry>;
  updateBookingInquiryStatus(id: string, status: string): Promise<BookingInquiry | undefined>;
  
  // Testimonial methods
  getTestimonials(): Promise<Testimonial[]>;
  getFeaturedTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  
  // City methods
  getCities(): Promise<City[]>;
  getAvailableCities(): Promise<City[]>;
  getCityByName(name: string): Promise<City | undefined>;
  createCity(city: InsertCity): Promise<City>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private caseStudies: Map<string, CaseStudy>;
  private achievements: Map<string, Achievement>;
  private bookingInquiries: Map<string, BookingInquiry>;
  private testimonials: Map<string, Testimonial>;
  private cities: Map<string, City>;

  constructor() {
    this.users = new Map();
    this.caseStudies = new Map();
    this.achievements = new Map();
    this.bookingInquiries = new Map();
    this.testimonials = new Map();
    this.cities = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize with real data from dmduav.com
    
    // Case Studies
    const caseStudiesData: Array<Omit<CaseStudy, 'id' | 'createdAt'>> = [
      {
        title: "Sun Life Hong Kong",
        client: "永明金融 (Sun Life)",
        category: "Corporate Event",
        droneCount: 1500,
        location: "Hong Kong",
        description: "香港大规模无人机汇演，Sun Life永明举办了一场大型无人机表演，为市民带来美轮美奂的视觉盛宴。",
        imageUrl: "https://www.dmduav.com/uploads/image/20250610/64c1fdc4645682b15e5ba5eb25286be3.jpg",
        year: 2024,
        featured: true,
        achievements: ["Large Scale Corporate", "Hong Kong Record"],
      },
      {
        title: "Guinness World Record Challenge",
        client: "吉尼斯官方",
        category: "World Record",
        droneCount: 10197,
        location: "China",
        description: "2024年9月26日，创造 单台电脑控制最多无人机同时升空 和 最多无人机组成的空中图案 两项吉尼斯世界纪录",
        imageUrl: "https://www.dmduav.com/uploads/image/20250107/7c175abd724e82cbc2bc0af3494a581e.jpg",
        year: 2024,
        featured: true,
        achievements: ["Guinness World Record", "Dual Record Holder"],
      },
      {
        title: "CCTV Spring Festival Gala",
        client: "央视春晚",
        category: "TV Performance",
        droneCount: 3000,
        location: "Chongqing",
        description: "大漠大六次荣登央视春晚，2025年亮相央视春晚重庆分会场为全国观众呈现了一场视觉盛宴。",
        imageUrl: "https://www.dmduav.com/uploads/image/20250219/1ed9454c7f2b53b90bdaa782ffe2b6c5.jpg",
        year: 2025,
        featured: true,
        achievements: ["CCTV Spring Festival", "6 Years Featured"],
      },
      {
        title: "Dubai World Expo 2020",
        client: "迪拜世博会中国馆",
        category: "International Expo",
        droneCount: 120,
        location: "Dubai",
        description: "大漠大被选定为迪拜世博会中国馆官方合作伙伴，在为期6个月的世博会开幕期间，每晚通过7分钟光影变幻，数百架无人机巧妙组合",
        imageUrl: "https://www.dmduav.com/uploads/image/20250104/4e7737989e0b0c782afa86105a0bd4f4.jpg",
        year: 2020,
        featured: true,
        achievements: ["Official Partner", "6 Month Run"],
      },
      {
        title: "Shenzhen Bay Sky Show",
        client: "深圳湾",
        category: "Tourism",
        droneCount: 500,
        location: "Shenzhen",
        description: "Regular tourism attraction shows featuring city landmarks and cultural themes",
        imageUrl: "https://www.dmduav.com/uploads/image/20250109/71b2201de56e75c2c8397a17ea02acf5.png",
        year: 2024,
        featured: false,
        achievements: ["Tourism Attraction", "Regular Shows"],
      },
      {
        title: "Louis Vuitton Men's Fashion Show",
        client: "路易威登",
        category: "Fashion",
        droneCount: 800,
        location: "Hong Kong",
        description: "Exclusive fashion week drone choreography featuring luxury brand elements and artistic formations",
        imageUrl: "https://www.dmduav.com/uploads/image/20250107/cf41d5be2d28ea15f2493447dd472c86.jpg",
        year: 2024,
        featured: true,
        achievements: ["Luxury Fashion", "Brand Integration"],
      },
    ];

    caseStudiesData.forEach(data => {
      const id = randomUUID();
      this.caseStudies.set(id, {
        ...data,
        id,
        createdAt: new Date(),
      });
    });

    // Achievements
    const achievementsData: Array<Omit<Achievement, 'id'>> = [
      {
        title: "Guinness World Record",
        description: "10,197 drones controlled by single computer",
        type: "world_record",
        droneCount: 10197,
        date: "September 26, 2024",
        imageUrl: "https://www.dmduav.com/uploads/image/20250107/7c175abd724e82cbc2bc0af3494a581e.jpg",
        badge: "Guinness",
        featured: true,
      },
      {
        title: "6 Years CCTV Spring Festival",
        description: "Only company featured 6 times on China's most-watched TV event",
        type: "tv_appearance",
        droneCount: 3000,
        date: "2020-2025",
        imageUrl: "https://www.dmduav.com/uploads/image/20250219/1ed9454c7f2b53b90bdaa782ffe2b6c5.jpg",
        badge: "CCTV",
        featured: true,
      },
      {
        title: "Dubai World Expo Official Partner",
        description: "Exclusive drone performance partner for China Pavilion",
        type: "partnership",
        droneCount: 120,
        date: "2020",
        imageUrl: "https://www.dmduav.com/uploads/image/20250104/4e7737989e0b0c782afa86105a0bd4f4.jpg",
        badge: "Dubai Expo",
        featured: true,
      },
      {
        title: "1000+ Global Clients",
        description: "Trusted by Fortune 500 companies and celebrities worldwide",
        type: "milestone",
        droneCount: null,
        date: "Since 2019",
        imageUrl: "https://images.unsplash.com/photo-1541877944-ac82a091518a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        badge: "Global Trust",
        featured: true,
      },
    ];

    achievementsData.forEach(data => {
      const id = randomUUID();
      this.achievements.set(id, { ...data, id });
    });

    // Testimonials
    const testimonialsData: Array<Omit<Testimonial, 'id'>> = [
      {
        name: "James Chen",
        title: "Marketing Director",
        company: "Sun Life",
        content: "The 1500-drone show in Hong Kong exceeded all expectations. WindDot delivered a world-class performance that elevated our brand activation to international recognition.",
        rating: 5,
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        featured: true,
        eventType: "Corporate Event",
      },
      {
        name: "Sarah Martinez",
        title: "Bride",
        company: null,
        content: "Our wedding drone show was absolutely magical. The heart formations and our initials in the sky made our special day truly unforgettable. Everyone is still talking about it!",
        rating: 5,
        imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        featured: true,
        eventType: "Wedding",
      },
      {
        name: "Lisa Thompson",
        title: "Event Producer",
        company: "Dubai Events",
        content: "Working with WindDot for our corporate events has been incredible. Their professionalism, safety standards, and creative execution are unmatched in the industry.",
        rating: 5,
        imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        featured: true,
        eventType: "Corporate Event",
      },
    ];

    testimonialsData.forEach(data => {
      const id = randomUUID();
      this.testimonials.set(id, { ...data, id });
    });

    // Cities
    const citiesData: Array<Omit<City, 'id'>> = [
      { name: "New York", country: "USA", timezone: "EST", available: true, leadTime: 4, restrictions: [] },
      { name: "Los Angeles", country: "USA", timezone: "PST", available: true, leadTime: 4, restrictions: [] },
      { name: "London", country: "UK", timezone: "GMT", available: true, leadTime: 6, restrictions: ["Weather dependent"] },
      { name: "Tokyo", country: "Japan", timezone: "JST", available: true, leadTime: 6, restrictions: ["Advance permits required"] },
      { name: "Dubai", country: "UAE", timezone: "GST", available: true, leadTime: 4, restrictions: [] },
      { name: "Hong Kong", country: "Hong Kong", timezone: "HKT", available: true, leadTime: 4, restrictions: [] },
      { name: "Shanghai", country: "China", timezone: "CST", available: true, leadTime: 6, restrictions: ["Special permits required"] },
      { name: "Singapore", country: "Singapore", timezone: "SGT", available: true, leadTime: 4, restrictions: [] },
      { name: "Sydney", country: "Australia", timezone: "AEST", available: true, leadTime: 6, restrictions: [] },
      { name: "Paris", country: "France", timezone: "CET", available: true, leadTime: 6, restrictions: ["Weather dependent"] },
    ];

    citiesData.forEach(data => {
      const id = randomUUID();
      this.cities.set(id, { ...data, id });
    });
  }

  // User methods (legacy compatibility)
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Case Study methods
  async getCaseStudies(): Promise<CaseStudy[]> {
    return Array.from(this.caseStudies.values()).sort((a, b) => b.year - a.year);
  }

  async getFeaturedCaseStudies(): Promise<CaseStudy[]> {
    return Array.from(this.caseStudies.values()).filter(cs => cs.featured).sort((a, b) => b.year - a.year);
  }

  async getCaseStudyById(id: string): Promise<CaseStudy | undefined> {
    return this.caseStudies.get(id);
  }

  async getCaseStudiesByCategory(category: string): Promise<CaseStudy[]> {
    return Array.from(this.caseStudies.values()).filter(cs => cs.category === category);
  }

  async createCaseStudy(insertCaseStudy: InsertCaseStudy): Promise<CaseStudy> {
    const id = randomUUID();
    const caseStudy: CaseStudy = { 
      ...insertCaseStudy, 
      id, 
      createdAt: new Date() 
    };
    this.caseStudies.set(id, caseStudy);
    return caseStudy;
  }

  // Achievement methods
  async getAchievements(): Promise<Achievement[]> {
    return Array.from(this.achievements.values());
  }

  async getFeaturedAchievements(): Promise<Achievement[]> {
    return Array.from(this.achievements.values()).filter(a => a.featured);
  }

  async getAchievementById(id: string): Promise<Achievement | undefined> {
    return this.achievements.get(id);
  }

  async createAchievement(insertAchievement: InsertAchievement): Promise<Achievement> {
    const id = randomUUID();
    const achievement: Achievement = { ...insertAchievement, id };
    this.achievements.set(id, achievement);
    return achievement;
  }

  // Booking methods
  async getBookingInquiries(): Promise<BookingInquiry[]> {
    return Array.from(this.bookingInquiries.values()).sort((a, b) => 
      (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async getBookingInquiryById(id: string): Promise<BookingInquiry | undefined> {
    return this.bookingInquiries.get(id);
  }

  async createBookingInquiry(insertInquiry: InsertBookingInquiry): Promise<BookingInquiry> {
    const id = randomUUID();
    const inquiry: BookingInquiry = { 
      ...insertInquiry, 
      id, 
      status: "pending",
      createdAt: new Date() 
    };
    this.bookingInquiries.set(id, inquiry);
    return inquiry;
  }

  async updateBookingInquiryStatus(id: string, status: string): Promise<BookingInquiry | undefined> {
    const inquiry = this.bookingInquiries.get(id);
    if (inquiry) {
      inquiry.status = status;
      this.bookingInquiries.set(id, inquiry);
    }
    return inquiry;
  }

  // Testimonial methods
  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values());
  }

  async getFeaturedTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values()).filter(t => t.featured);
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = { ...insertTestimonial, id };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  // City methods
  async getCities(): Promise<City[]> {
    return Array.from(this.cities.values()).sort((a, b) => a.name.localeCompare(b.name));
  }

  async getAvailableCities(): Promise<City[]> {
    return Array.from(this.cities.values()).filter(c => c.available).sort((a, b) => a.name.localeCompare(b.name));
  }

  async getCityByName(name: string): Promise<City | undefined> {
    return Array.from(this.cities.values()).find(c => c.name.toLowerCase() === name.toLowerCase());
  }

  async createCity(insertCity: InsertCity): Promise<City> {
    const id = randomUUID();
    const city: City = { ...insertCity, id };
    this.cities.set(id, city);
    return city;
  }
}

export const storage = new MemStorage();
