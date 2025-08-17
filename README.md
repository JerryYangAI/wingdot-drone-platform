# WingDot - Global Drone Light Show Platform

![WingDot](https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400)

WingDot is a comprehensive full-stack web application for booking drone light show services worldwide. The platform serves both corporate clients and individual customers with spectacular drone performances across 100+ cities globally.

## ✨ Key Features

### Dual Customer Pathways
- **Corporate Events**: Enterprise packages for product launches, brand activations, and festivals
- **Personal Shows**: Wedding packages, birthday celebrations, and romantic proposals

### Showcase Capabilities
- **Achievement Gallery**: Interactive displays of world records and major performances
- **Case Studies**: Detailed project portfolios with technical specifications
- **Real-time Booking**: Dynamic pricing and availability across global locations

### Notable Achievements Featured
- 🏆 **Guinness World Record**: 10,197 drones controlled by single computer
- 📺 **6-Year CCTV Partnership**: Only company featured 6 consecutive times on China's Spring Festival Gala
- 🌍 **Dubai World Expo**: Official drone performance partner for China Pavilion
- 🎯 **100% Safety Record**: Zero incidents across 10,000+ performances

## 🚀 Technical Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling and hot reload
- **Wouter** for lightweight routing
- **Shadcn/UI** components with Radix primitives
- **Tailwind CSS** with custom design tokens
- **TanStack Query** for server state management
- **React Hook Form** with Zod validation

### Backend
- **Node.js** with Express.js
- **TypeScript** with ES modules
- **Drizzle ORM** with PostgreSQL
- **Neon Database** serverless connection
- **RESTful API** design with error handling

### UI/UX Design
- **Brand Colors**: Electric blue (#00D2FF), Neon purple (#8A2BE2), Gold (#FFD700)
- **Dark Theme** with gradient backgrounds
- **Responsive Design** supporting mobile and desktop
- **Custom Animations** for counters and transitions

## 🛠 Development

### Prerequisites
- Node.js 20+
- PostgreSQL database (Neon serverless recommended)

### Installation
```bash
# Clone the repository
git clone https://github.com/your-username/wingdot.git
cd wingdot

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables
```env
DATABASE_URL=your_postgresql_connection_string
NODE_ENV=development
```

### Project Structure
```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/        # Route components
│   │   ├── hooks/        # Custom React hooks
│   │   └── lib/          # Utilities and constants
├── server/                # Express backend
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API routes
│   └── storage.ts        # Database interface
├── shared/               # Shared types and schemas
│   └── schema.ts         # Database schema definitions
└── components.json       # Shadcn UI configuration
```

## 📊 Data Models

### Core Entities
- **Case Studies**: Performance portfolios with client details and achievements
- **Achievements**: Company milestones and world records
- **Bookings**: Customer inquiries with pricing and requirements
- **Testimonials**: Client feedback and success stories
- **Cities**: Global service locations with availability

## 🌐 API Endpoints

### Public Endpoints
- `GET /api/case-studies` - Featured performances
- `GET /api/achievements` - Company achievements
- `GET /api/testimonials` - Client testimonials
- `GET /api/cities` - Available service locations

### Booking Endpoints
- `POST /api/bookings/corporate` - Corporate event booking
- `POST /api/bookings/personal` - Personal celebration booking

## 🎨 Design System

### Color Palette
```css
--electric: #00D2FF        /* Primary brand color */
--neon-purple: #8A2BE2     /* Secondary accent */
--gold: #FFD700            /* Achievement highlights */
--navy: #1a1f2e            /* Dark background */
--black: #000000           /* Pure black */
```

### Typography
- **Display Font**: Custom display font for headlines
- **Body Font**: System font stack for readability
- **Icon Library**: Lucide React for consistency

## 📱 Pages Overview

- **Homepage**: Dual entrance with achievement showcases
- **Corporate Events**: Enterprise packages and case studies
- **Personal Shows**: Wedding and celebration packages
- **Gallery**: Filterable case study collection
- **About**: Company timeline, team, and certifications
- **Case Study Details**: Individual performance portfolios

## 🛡 Safety & Compliance

- FAA Part 107 Certified
- EASA Certified
- CAAC Approved (China)
- ISO 9001 Quality Management
- Comprehensive Liability Insurance
- AI-powered collision avoidance systems

## 📈 Performance Metrics

- **Global Reach**: 100+ cities across 6 continents
- **Track Record**: 10,000+ successful performances
- **Precision**: ±10cm GPS accuracy per drone
- **Scale**: Up to 10,197 drones in single show
- **Safety**: Zero incidents in company history

## 🤝 Contributing

This is a production application for WingDot's global drone light show services. For business inquiries or partnership opportunities, please contact through the website's booking system.

## 📄 License

Copyright © 2024 WingDot. All rights reserved.

---

**WingDot** - *Lighting up celebrations worldwide, one drone at a time.* ✨🚁