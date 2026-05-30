export interface Vehicle {
  id: string;
  name: string;
  type: string;
  description: string;
  image: string;
  passengers: number;
  luggage: number;
  rating: number;
  hourlyRate: number;
  specs: string[];
  features: string[];
}

export interface Chauffeur {
  id: string;
  name: string;
  rating: number;
  trips: number;
  bio: string;
  image: string;
  specialties: string[];
  phone?: string;
  licenseNumber?: string;
  status?: "active" | "resting" | "suspended";
  assignedVehicleId?: string;
}

export interface AmenitySelection {
  bottledWater: "still" | "sparkling" | "none";
  newspaper: "wsj" | "nytimes" | "financial-times" | "none";
  childSeat: boolean;
  meetingSign: boolean;
  wifiConnection: boolean;
}

export interface Booking {
  id: string;
  code: string;
  serviceType: string;
  pickupAddress: string;
  dropoffAddress: string;
  hourlyHours?: number;
  pickupDate: string;
  pickupTime: string;
  vehicleId: string;
  passengerCount: number;
  luggageCount: number;
  amenities: AmenitySelection;
  name: string;
  email: string;
  phone: string;
  cardNumber?: string;
  totalCost: number;
  status: "confirmed" | "completed" | "cancelled" | "chauffeur_assigned";
  chauffeurId?: string;
  createdAt: string;
}

export interface ServiceType {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
  details: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  recommendedVehicleId?: string;
}
