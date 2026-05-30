import { Vehicle, Chauffeur, ServiceType } from "./types";

export const FLEET_VEHICLES: Vehicle[] = [
  {
    id: "s-class",
    name: "Mercedes-Benz S-Class",
    type: "Executive Sedan",
    description: "The peak of premium engineering and passenger comfort. Ideal for board-level corporate travel and airport transfers.",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop",
    passengers: 3,
    luggage: 3,
    rating: 4.9,
    hourlyRate: 150,
    specs: ["4.0L V8 Biturbo Engine", "Active Air Suspension", "Rear Seat Warmers & Massage", "Panoramic Sunroof"],
    features: ["Complimentary High-speed Wi-Fi", "Daily Financial Newspaper", "Ambient Multi-color Lighting", "Acoustic Comfort Glass"]
  },
  {
    id: "escalade",
    name: "Cadillac Escalade ESV",
    type: "Luxury SUV",
    description: "An intimidating blend of power, space, and premium features, offering generous legroom and cargo capacity.",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop",
    passengers: 6,
    luggage: 6,
    rating: 4.8,
    hourlyRate: 185,
    specs: ["6.2L Dynamic V8 Engine", "Magnetic Ride Control", "Super Cruise Driver Assist", "36-speaker AKG Sound System"],
    features: ["Excess Bag Space", "Rear Passenger Dual Screens", "Executive Climate Zoning", "Heated Leather Captain Chairs"]
  },
  {
    id: "stretch-limo",
    name: "Lincoln Town Car Stretch",
    type: "Elite Limousine",
    description: "The timeless standard of luxury celebrations. Features a fully equipped bar and partition for complete privacy.",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800&auto=format&fit=crop",
    passengers: 8,
    luggage: 4,
    rating: 5.0,
    hourlyRate: 250,
    specs: ["V8 High-torque Powertrain", "Double Stretch Chassis", "Heavy Duty Climate Compressors", "Air-ride Self-levelling"],
    features: ["Pristine Mini-bar with Champagne", "Privacy Partition Console", "Fiber Optic Neo Star Lighting", "State-of-the-art Multimedia Hub"]
  },
  {
    id: "sprinter-jet",
    name: "Mercedes-Benz Sprinter Jet",
    type: "Executive Sprinter",
    description: "Walk-in luxury cabins designed as a mobile boardroom, permitting optimal corporate roadshows and team transfers.",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=800&auto=format&fit=crop",
    passengers: 12,
    luggage: 10,
    rating: 4.9,
    hourlyRate: 220,
    specs: ["3.0L V6 Turbo Diesel", "Extended High Roof Layout", "Smart Driver Assist package", "Rear Air Ride Suspension"],
    features: ["Conference Seating with Desks", "4K Ultra-wide Digital Displays", "Full 120V Outlets Setup", "Mini-refrigerator with Beverages"]
  }
];

export const CHAUFFEURS_LIST: Chauffeur[] = [
  {
    id: "ch-james",
    name: "James Sterling",
    rating: 5.0,
    trips: 1840,
    bio: "Former precision military driver with over a decade of luxury white-glove transport experience. Fluent in English and French.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    specialties: ["Discreet Corporate Roadshows", "VVIP High Security Escorts", "Concierge Assist"]
  },
  {
    id: "ch-elena",
    name: "Elena Rostova",
    rating: 4.9,
    trips: 1250,
    bio: "Extensive knowledge of California bay area routes and hospitality. Committed to safe, professional, and tranquil customer trips.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    specialties: ["Celebrity Discreet Transfer", "Intricate Airport Protocols", "Bespoke Winery Tours"]
  },
  {
    id: "ch-marcus",
    name: "Marcus Vance",
    rating: 4.9,
    trips: 2100,
    bio: "Precision timing expert who closely monitors international flight schedules and traffic diagnostics. Renowned for zero delays.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
    specialties: ["Time-critical Airport Runs", "Cross-state Long Distance", "Multilingual Escort Interface"]
  }
];

export const SERVICES_LIST: ServiceType[] = [
  {
    id: "airport-transfer",
    name: "Airport Transfers",
    description: "Stress-free airport pickups and drop-offs. We track your flight details seamlessly to adjust for delayed gates.",
    icon: "Plane",
    features: ["Real-time Flight Surveillance", "Meet & Greet Arrivals Service", "60 Minutes Complementary Waiting Time", "Terminal Curb-side Coordination"],
    details: "Your stress-free gateway. Our specialized team tracks international and domestic flights directly via aviation feeds. Your corporate chauffeur awaits with an executive name placard right at arrival halls, handles all luggage pieces, and transfers you in maximum acoustic serenity."
  },
  {
    id: "city-to-city",
    name: "City to City Rides",
    description: "Relaxing, high-speed regional travel bypassing airports and train depots completely. Perfect for quiet productivity.",
    icon: "Navigation",
    features: ["Door-to-door Flat rates", "In-route Wi-Fi Mobile Offices", "Personalized Stops / Refreshers", "Optimal Direct Highway Travel"],
    details: "The business alternative to standard flights. Skip boarding queues, security checks, and delays. Traveling between regional business capitals takes of physical toll; we turn highway commutes into peaceful mobile boardrooms or restful chambers equipped with premium amenities."
  },
  {
    id: "hourly-hire",
    name: "Hourly Hire",
    description: "Keep a dedicated elite vehicle and professional chauffeur completely on-call. Unmatched schedule flexibility.",
    icon: "Clock",
    features: ["Dedicated Chauffeur On-Site", "Unlimited Pickups & Stops", "Instant Route Planning Changes", "Hourly Block Pricing Structure"],
    details: "Ultimate flexibility on demand. Perfect for complex investor roadshows, VIP events, or shopping excursions in major metro hubs. Keep a pristine vehicle right at the entrance, moving immediately precisely when you decide to step outside."
  },
  {
    id: "chauffeur-service",
    name: "Chauffeur Service",
    description: "An absolute professional driver to handle your daily journeys with total care, safety, and silence.",
    icon: "UserCheck",
    features: ["Strict Non-Disclosure Protocols", "Route Familiarity Mastery", "Luggage & Concierge Delivery", "Premium Attire & Demeanor"],
    details: "The executive standard of absolute privacy and reliability. Our drivers undergo extreme security standardisation, behavioral etiquette examinations, and background clearances. We guarantee 100% discrete private transportation."
  },
  {
    id: "limousine-service",
    name: "Limousine Service",
    description: "Arrive in high elegance on key occasions. Fully appointed visual stretch vehicles with onboard mini-bars.",
    icon: "Sparkles",
    features: ["Full Laser Light Acoustics", "Complimentary Selected Drinks", "Wedding/Gala Dressing Decors", "Red Carpet Arrival Welcomes"],
    details: "Making grand entrances timeless. From executive galas and high-fashion red carpets to beautiful countryside weddings, our hand-crafted, meticulously detailed stretch limousines add a lasting touch of prestige, luxury, and celebration."
  }
];
