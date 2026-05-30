import React, { useState, useEffect } from "react";
import { 
  getFleet, saveFleet, 
  getChauffeurs, saveChauffeurs, 
  getBookings, saveBookings 
} from "../lib/dataService";
import { Booking, Vehicle, Chauffeur } from "../types";
import { 
  TrendingUp, Users, Car, CheckCircle, Clock, 
  X, ShieldAlert, Award, Calendar, Edit, Delete, PlusCircle, Trash2, 
  Sparkles, FileText, Check, LayoutDashboard, Shuffle, MapPin, DollarSign 
} from "lucide-react";

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [fleet, setFleet] = useState<Vehicle[]>([]);
  const [chauffeurs, setChauffeurs] = useState<Chauffeur[]>([]);
  const [activeTab, setActiveTab] = useState<"reservations" | "fleet" | "chauffeurs" | "system">("reservations");

  // Filter for bookings
  const [bookingFilter, setBookingFilter] = useState<string>("all");

  // Editing state for Booking
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);

  // New Booking State (Direct dispatch entry)
  const [isAddingBooking, setIsAddingBooking] = useState(false);
  const [newBookingData, setNewBookingData] = useState({
    name: "",
    email: "",
    phone: "",
    pickupAddress: "",
    dropoffAddress: "",
    pickupDate: "",
    pickupTime: "",
    vehicleId: "",
    passengerCount: 1,
    luggageCount: 1,
    serviceType: "airport-transfer",
    hourlyHours: 3,
    totalCost: 150
  });

  // Adding Fleet State
  const [isAddingVehicle, setIsAddingVehicle] = useState(false);
  const [newVehicle, setNewVehicle] = useState({
    id: "",
    name: "",
    type: "Executive Sedan",
    description: "",
    image: "",
    passengers: 4,
    luggage: 3,
    rating: 5.0,
    hourlyRate: 150,
    specsText: "V8 Engine, Air Suspension",
    featuresText: "Wi-Fi Complimentary, Newspaper Still"
  });

  // Adding Chauffeur State
  const [isAddingChauffeur, setIsAddingChauffeur] = useState(false);
  const [newChauffeur, setNewChauffeur] = useState({
    id: "",
    name: "",
    rating: 5.0,
    trips: 0,
    bio: "",
    image: "",
    phone: "",
    licenseNumber: "",
    status: "active" as "active" | "resting" | "suspended",
    assignedVehicleId: "",
    specialtiesText: "VVIP Escorts, Defensive Driving"
  });

  // Editing Chauffeur State
  const [editingChauffeur, setEditingChauffeur] = useState<Chauffeur | null>(null);

  // Load everything on mount
  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setBookings(getBookings());
    setFleet(getFleet());
    setChauffeurs(getChauffeurs());
  };

  // Pre-populate realistic mock bookings if list is dry
  const handleGenerateMocks = () => {
    const activeVehicles = getFleet();
    const activeChauffeurs = getChauffeurs();

    const mocks: Booking[] = [
      {
        id: "mock-1",
        code: "BK-VVIP-231",
        serviceType: "airport-transfer",
        pickupAddress: "LAX Private Terminal 4",
        dropoffAddress: "The Beverly Hills Hotel, Sunset Blvd",
        pickupDate: "2026-06-02",
        pickupTime: "14:30",
        vehicleId: activeVehicles[0]?.id || "s-class",
        passengerCount: 2,
        luggageCount: 3,
        amenities: { bottledWater: "sparkling", newspaper: "financial-times", childSeat: false, meetingSign: true, wifiConnection: true },
        name: "Hon. Sarah Jenkins",
        email: "sarah.jenkins@parliament.gov",
        phone: "+1 (310) 902-1445",
        totalCost: 350,
        status: "chauffeur_assigned",
        chauffeurId: activeChauffeurs[0]?.id || "ch-james",
        createdAt: new Date().toISOString()
      },
      {
        id: "mock-2",
        code: "BK-ROAD-981",
        serviceType: "hourly-hire",
        pickupAddress: "Wall Street Securities Hub",
        dropoffAddress: "Midtown Manhattan Executive Heliport",
        hourlyHours: 6,
        pickupDate: "2026-06-03",
        pickupTime: "09:00",
        vehicleId: activeVehicles[1]?.id || "escalade",
        passengerCount: 4,
        luggageCount: 4,
        amenities: { bottledWater: "still", newspaper: "wsj", childSeat: false, meetingSign: false, wifiConnection: true },
        name: "Douglas Sterling V",
        email: "doug@sterlingfunds.com",
        phone: "+1 (212) 555-0199",
        totalCost: 1110,
        status: "confirmed",
        createdAt: new Date().toISOString()
      },
      {
        id: "mock-3",
        code: "BK-CITE-442",
        serviceType: "city-to-city",
        pickupAddress: "San Francisco Fairmont Hotel",
        dropoffAddress: "Napa Valley Estate Resort",
        pickupDate: "2026-06-05",
        pickupTime: "11:00",
        vehicleId: activeVehicles[2]?.id || "stretch-limo",
        passengerCount: 6,
        luggageCount: 2,
        amenities: { bottledWater: "sparkling", newspaper: "nytimes", childSeat: false, meetingSign: false, wifiConnection: true },
        name: "Amara & Julian",
        email: "amara.julian@wedding.co",
        phone: "+1 (415) 830-4921",
        totalCost: 750,
        status: "completed",
        chauffeurId: activeChauffeurs[1]?.id || "ch-elena",
        createdAt: new Date().toISOString()
      },
      {
        id: "mock-4",
        code: "BK-INT-620",
        serviceType: "airport-transfer",
        pickupAddress: "Signature Flight Support SFO",
        dropoffAddress: "Silicon Valley Tech Summit, San Jose",
        pickupDate: "2026-06-06",
        pickupTime: "18:15",
        vehicleId: activeVehicles[3]?.id || "sprinter-jet",
        passengerCount: 8,
        luggageCount: 9,
        amenities: { bottledWater: "still", newspaper: "financial-times", childSeat: false, meetingSign: true, wifiConnection: true },
        name: "Dr. Kenji Sato",
        email: "sato@quantum-core.jp",
        phone: "+81 90 4112 0032",
        totalCost: 440,
        status: "cancelled",
        createdAt: new Date().toISOString()
      }
    ];

    saveBookings(mocks);
    refreshData();
  };

  const handleClearBookings = () => {
    saveBookings([]);
    refreshData();
  };

  // Change Reservation status directly
  const handleChangeStatus = (id: string, status: Booking["status"]) => {
    const updated = bookings.map((b) => {
      if (b.id === id) {
        return { ...b, status };
      }
      return b;
    });
    saveBookings(updated);
    setBookings(updated);
  };

  // Assign driver to reservation
  const handleAssignDriver = (bookingId: string, chauffeurId: string) => {
    const updated = bookings.map((b) => {
      if (b.id === bookingId) {
        return { ...b, chauffeurId: chauffeurId || undefined, status: chauffeurId ? ("chauffeur_assigned" as const) : ("confirmed" as const) };
      }
      return b;
    });
    saveBookings(updated);
    setBookings(updated);
  };

  // Delete Reservation completely
  const handleDeleteBooking = (id: string) => {
    if (confirm("Are you sure you want to delete this trip request permanently?")) {
      const filtered = bookings.filter((b) => b.id !== id);
      saveBookings(filtered);
      setBookings(filtered);
    }
  };

  // Trigger inline save edit
  const handleSaveBookingEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBooking) return;

    const updated = bookings.map((b) => b.id === editingBooking.id ? editingBooking : b);
    saveBookings(updated);
    setBookings(updated);
    setEditingBooking(null);
  };

  // Create Phone / Direct manual dispatch Booking
  const handleCreateManualBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookingData.name || !newBookingData.email) return;

    const selectedVehicle = fleet.find((v) => v.id === newBookingData.vehicleId) || fleet[0];
    const generatedCode = "BK-MANUAL-" + Math.floor(100 + Math.random() * 900);

    const manualBooking: Booking = {
      id: "manual-" + Date.now(),
      code: generatedCode,
      serviceType: newBookingData.serviceType,
      pickupAddress: newBookingData.pickupAddress || "Direct Dispatch Request",
      dropoffAddress: newBookingData.dropoffAddress || "Special Event Terminal",
      pickupDate: newBookingData.pickupDate || new Date().toISOString().split("T")[0],
      pickupTime: newBookingData.pickupTime || "12:00",
      vehicleId: selectedVehicle?.id || "s-class",
      passengerCount: Number(newBookingData.passengerCount),
      luggageCount: Number(newBookingData.luggageCount),
      hourlyHours: newBookingData.serviceType === "hourly-hire" ? Number(newBookingData.hourlyHours) : undefined,
      amenities: {
        bottledWater: "still",
        newspaper: "wsj",
        childSeat: false,
        meetingSign: false,
        wifiConnection: true
      },
      name: newBookingData.name,
      email: newBookingData.email.toLowerCase(),
      phone: newBookingData.phone,
      totalCost: Number(newBookingData.totalCost) || 150,
      status: "confirmed",
      createdAt: new Date().toISOString()
    };

    const updated = [manualBooking, ...bookings];
    saveBookings(updated);
    setBookings(updated);
    setIsAddingBooking(false);
    // Reset data
    setNewBookingData({
      name: "",
      email: "",
      phone: "",
      pickupAddress: "",
      dropoffAddress: "",
      pickupDate: "",
      pickupTime: "",
      vehicleId: fleet[0]?.id || "s-class",
      passengerCount: 1,
      luggageCount: 1,
      serviceType: "airport-transfer",
      hourlyHours: 3,
      totalCost: 150
    });
  };

  // Adding Vehicles
  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVehicle.name || !newVehicle.id) return;

    const added: Vehicle = {
      id: newVehicle.id.toLowerCase().replace(/\s+/g, "-"),
      name: newVehicle.name,
      type: newVehicle.type,
      description: newVehicle.description || "Elite administrative fleet standard asset.",
      image: newVehicle.image || "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop",
      passengers: Number(newVehicle.passengers),
      luggage: Number(newVehicle.luggage),
      rating: Number(newVehicle.rating) || 5.0,
      hourlyRate: Number(newVehicle.hourlyRate) || 120,
      specs: newVehicle.specsText.split(",").map(t => t.trim()).filter(Boolean),
      features: newVehicle.featuresText.split(",").map(t => t.trim()).filter(Boolean)
    };

    const updated = [...fleet, added];
    saveFleet(updated);
    setFleet(updated);
    setIsAddingVehicle(false);
    setNewVehicle({
      id: "",
      name: "",
      type: "Executive Sedan",
      description: "",
      image: "",
      passengers: 4,
      luggage: 3,
      rating: 5.0,
      hourlyRate: 150,
      specsText: "V8 Engine, Air Suspension",
      featuresText: "Wi-Fi Complimentary, Newspaper Still"
    });
  };

  // Deleting Vehicles
  const handleDeleteVehicle = (id: string) => {
    if (confirm("Are you sure you want to decommission this vehicle from the luxury fleet?")) {
      const filtered = fleet.filter((v) => v.id !== id);
      saveFleet(filtered);
      setFleet(filtered);
    }
  };

  // Adding Chauffeur
  const handleAddChauffeur = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChauffeur.name || !newChauffeur.id) return;

    const added: Chauffeur = {
      id: newChauffeur.id.toLowerCase().replace(/\s+/g, "-"),
      name: newChauffeur.name,
      rating: Number(newChauffeur.rating) || 5.0,
      trips: Number(newChauffeur.trips) || 0,
      bio: newChauffeur.bio || "Certified elite 95 Star dispatch professional.",
      image: newChauffeur.image || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
      phone: newChauffeur.phone || "+1 (555) " + Math.floor(100 + Math.random() * 900) + "-" + Math.floor(1000 + Math.random() * 9000),
      licenseNumber: newChauffeur.licenseNumber || "TX-CDL-" + Math.floor(100000 + Math.random() * 900000),
      status: newChauffeur.status || "active",
      assignedVehicleId: newChauffeur.assignedVehicleId || undefined,
      specialties: newChauffeur.specialtiesText.split(",").map(t => t.trim()).filter(Boolean)
    };

    const updated = [...chauffeurs, added];
    saveChauffeurs(updated);
    setChauffeurs(updated);
    setIsAddingChauffeur(false);
    setNewChauffeur({
      id: "",
      name: "",
      rating: 5.0,
      trips: 0,
      bio: "",
      image: "",
      phone: "",
      licenseNumber: "",
      status: "active",
      assignedVehicleId: "",
      specialtiesText: "VVIP Escorts, Defensive Driving"
    });
  };

  // Saving Chauffeur modifications
  const handleSaveChauffeurEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingChauffeur) return;

    const updated = chauffeurs.map((c) => c.id === editingChauffeur.id ? editingChauffeur : c);
    saveChauffeurs(updated);
    setChauffeurs(updated);
    setEditingChauffeur(null);
  };

  // Deleting Chauffeur
  const handleDeleteChauffeur = (id: string) => {
    if (confirm("Are you sure you want to remove this professional driver from the certified rosters?")) {
      const filtered = chauffeurs.filter((c) => c.id !== id);
      saveChauffeurs(filtered);
      setChauffeurs(filtered);
    }
  };

  // Statistics Calculations
  const totalRevenue = bookings
    .filter((b) => b.status === "completed" || b.status === "confirmed" || b.status === "chauffeur_assigned")
    .reduce((sum, b) => sum + b.totalCost, 0);

  const activeTripsCount = bookings.filter((b) => b.status === "confirmed" || b.status === "chauffeur_assigned").length;
  const completedTripsCount = bookings.filter((b) => b.status === "completed").length;

  const filteredBookings = bookings.filter((b) => {
    if (bookingFilter === "all") return true;
    return b.status === bookingFilter;
  });

  return (
    <div id="admin-management-office" className="bg-stone-950 text-stone-100 font-sans pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Banner Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-4 border-b border-stone-850">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-6 w-12 bg-amber-500 text-stone-950 font-mono text-[10px] font-bold flex items-center justify-center rounded">ADMIN</span>
              <span className="text-xs font-mono text-amber-500 uppercase tracking-wider">Dispatch Operations Control Desk</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold uppercase text-white font-display mt-1">95 Star Management System</h1>
            <p className="text-stone-500 text-xs mt-1">Authorized access console for secure fleet assignment & live booking diagnostic records</p>
          </div>
          
          <button
            onClick={onLogout}
            className="flex items-center justify-center gap-1.5 border border-rose-500/30 hover:bg-rose-500/10 text-rose-400 text-xs font-mono px-4 py-2 rounded transition-all"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Sign Out Operations
          </button>
        </div>

        {/* Dashboard Quick Stats Bento */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 font-sans">
          <div className="bg-stone-900 border border-stone-850/60 p-5 rounded-xl flex items-center gap-4">
            <div className="h-10 w-10 bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center rounded-lg shrink-0">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-stone-500 uppercase block leading-none mb-1">Operational Revenue</span>
              <span className="text-lg sm:text-2xl font-bold font-mono text-white">${totalRevenue} USD</span>
            </div>
          </div>

          <div className="bg-stone-900 border border-stone-850/60 p-5 rounded-xl flex items-center gap-4">
            <div className="h-10 w-10 bg-sky-500/10 border border-sky-500/20 text-sky-450 flex items-center justify-center rounded-lg shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-stone-500 uppercase block leading-none mb-1">Active Escorts</span>
              <span className="text-lg sm:text-2xl font-bold font-mono text-white">{activeTripsCount} Trips</span>
            </div>
          </div>

          <div className="bg-stone-900 border border-stone-850/60 p-5 rounded-xl flex items-center gap-4">
            <div className="h-10 w-10 bg-amber-500/10 border border-amber-500/20 text-amber-505 flex items-center justify-center rounded-lg shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-stone-500 uppercase block leading-none mb-1">Fleet Standard Vehicles</span>
              <span className="text-lg sm:text-2xl font-bold font-mono text-white">{fleet.length} Units</span>
            </div>
          </div>

          <div className="bg-stone-900 border border-stone-850/60 p-5 rounded-xl flex items-center gap-4">
            <div className="h-10 w-10 bg-emerald-500/10 border border-emerald-500/20 text-emerald-450 flex items-center justify-center rounded-lg shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-stone-500 uppercase block leading-none mb-1">Elite Vetted Drivers</span>
              <span className="text-lg sm:text-2xl font-bold font-mono text-white">{chauffeurs.length} Masters</span>
            </div>
          </div>
        </div>

        {/* Administration Section Selectors Tabs */}
        <div className="flex border-b border-stone-900 mb-8 overflow-x-auto scrollbar-hide shrink-0 font-mono text-xs sm:text-sm">
          {[
            { key: "reservations", icon: FileText, label: "RESERVATIONS" },
            { key: "fleet", icon: Car, label: "FLEET INVENTORY" },
            { key: "chauffeurs", icon: Users, label: "CERTIFIED CHAUUFEURS" },
            { key: "system", icon: Shuffle, label: "DIAGNOSTICS & SIMULATOR" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key as any);
                setEditingBooking(null);
                setIsAddingBooking(false);
                setIsAddingVehicle(false);
                setIsAddingChauffeur(false);
              }}
              className={`flex items-center gap-2 px-6 py-3 border-b-2 hover:text-white uppercase transition-all tracking-wider ${
                activeTab === tab.key
                  ? "border-amber-500 text-amber-500 font-bold"
                  : "border-transparent text-stone-400"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* ======================= TAB CONTENT: RESERVATIONS ======================= */}
        {activeTab === "reservations" && (
          <div className="space-y-6">
            
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-stone-900 p-4 border border-stone-850/60 rounded-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono text-stone-400 uppercase mr-2 shrink-0">Filter Status:</span>
                {["all", "confirmed", "chauffeur_assigned", "completed", "cancelled"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setBookingFilter(f)}
                    className={`px-3 py-1 text-[10px] font-mono uppercase tracking-wider rounded border duration-150 transition-all ${
                      bookingFilter === f
                        ? "bg-amber-500 border-amber-500 text-stone-950 font-bold"
                        : "bg-stone-950 border-stone-850 text-stone-400 hover:text-white"
                    }`}
                  >
                    {f.replace("_", " ")}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setIsAddingBooking(!isAddingBooking)}
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 px-4 py-2 rounded text-xs font-bold font-sans uppercase flex items-center gap-1.5 self-stretch sm:self-auto"
              >
                <PlusCircle className="w-4 h-4" />
                Direct Telephone Booking
              </button>
            </div>

            {/* Direct Telephone Reservation Manual Input Drawer/Form */}
            {isAddingBooking && (
              <form onSubmit={handleCreateManualBooking} className="bg-stone-900 border border-amber-500/30 p-6 rounded-xl space-y-4 animate-fadeIn font-sans text-xs">
                <div className="flex justify-between items-center border-b border-stone-850 pb-2">
                  <h3 className="text-sm font-extrabold uppercase font-display text-white flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Manually Dispatch Direct Booking (Call Entry)
                  </h3>
                  <button type="button" onClick={() => setIsAddingBooking(false)} className="text-stone-500 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Passenger Legal Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Admiral James Vance"
                      value={newBookingData.name}
                      onChange={(e) => setNewBookingData({ ...newBookingData, name: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Passenger Email</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. james@admiral.com"
                      value={newBookingData.email}
                      onChange={(e) => setNewBookingData({ ...newBookingData, email: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:border-amber-500 focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Telephone Number</label>
                    <input
                      type="text"
                      placeholder="e.g. +1 (555) 902-1244"
                      value={newBookingData.phone}
                      onChange={(e) => setNewBookingData({ ...newBookingData, phone: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Pick Up Location Address</label>
                    <input
                      type="text"
                      required
                      placeholder="Street, Airport Terminal, Or VIP FBO Lounge"
                      value={newBookingData.pickupAddress}
                      onChange={(e) => setNewBookingData({ ...newBookingData, pickupAddress: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Drop Off Location Address</label>
                    <input
                      type="text"
                      required
                      placeholder="Destination Residence, Hotel, Or Docking Harbor"
                      value={newBookingData.dropoffAddress}
                      onChange={(e) => setNewBookingData({ ...newBookingData, dropoffAddress: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Pick Up Date</label>
                    <input
                      type="date"
                      required
                      value={newBookingData.pickupDate}
                      onChange={(e) => setNewBookingData({ ...newBookingData, pickupDate: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:border-amber-500 focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Flight/Pick Up Time (EST/local)</label>
                    <input
                      type="time"
                      required
                      value={newBookingData.pickupTime}
                      onChange={(e) => setNewBookingData({ ...newBookingData, pickupTime: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:border-amber-500 focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Assigned Fleet Class</label>
                    <select
                      value={newBookingData.vehicleId}
                      onChange={(e) => setNewBookingData({ ...newBookingData, vehicleId: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:border-amber-500 focus:outline-none"
                    >
                      {fleet.map((v) => (
                        <option key={v.id} value={v.id}>{v.name} (${v.hourlyRate}/hr)</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Route Class Pricing Override ($)</label>
                    <input
                      type="number"
                      value={newBookingData.totalCost}
                      onChange={(e) => setNewBookingData({ ...newBookingData, totalCost: Number(e.target.value) })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:border-amber-500 focus:outline-none font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Passengers (Pax)</label>
                    <input
                      type="number"
                      min={1}
                      value={newBookingData.passengerCount}
                      onChange={(e) => setNewBookingData({ ...newBookingData, passengerCount: Number(e.target.value) })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Luggage Count (bags)</label>
                    <input
                      type="number"
                      min={0}
                      value={newBookingData.luggageCount}
                      onChange={(e) => setNewBookingData({ ...newBookingData, luggageCount: Number(e.target.value) })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Service category</label>
                    <select
                      value={newBookingData.serviceType}
                      onChange={(e) => setNewBookingData({ ...newBookingData, serviceType: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none"
                    >
                      <option value="airport-transfer">Airport Transfers</option>
                      <option value="city-to-city">City to City Rides</option>
                      <option value="hourly-hire">Hourly Hire</option>
                      <option value="chauffeur-service">Chauffeur Service</option>
                    </select>
                  </div>
                  {newBookingData.serviceType === "hourly-hire" && (
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Hourly block (Hrs)</label>
                      <input
                        type="number"
                        min={1}
                        value={newBookingData.hourlyHours}
                        onChange={(e) => setNewBookingData({ ...newBookingData, hourlyHours: Number(e.target.value) })}
                        className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-mono"
                      />
                    </div>
                  )}
                </div>

                <div className="pt-2 flex justify-end gap-2 text-xs uppercase font-mono">
                  <button
                    type="button"
                    onClick={() => setIsAddingBooking(false)}
                    className="px-4 py-2 border border-stone-800 rounded text-stone-450 hover:bg-stone-950 hover:text-stone-300"
                  >
                    Discard Entry
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded"
                  >
                    Dispatch Manual Seat allocation
                  </button>
                </div>
              </form>
            )}

            {/* Direct Editing Booking Form overlay in tab */}
            {editingBooking && (
              <form onSubmit={handleSaveBookingEdit} className="bg-stone-905 border border-amber-500/50 p-6 rounded-xl space-y-4 animate-scaleIn font-sans text-xs">
                <div className="flex justify-between items-center border-b border-stone-850 pb-2">
                  <h3 className="text-sm font-bold uppercase text-white font-display">
                    Modify Active Log: <span className="font-mono text-amber-500">{editingBooking.code}</span>
                  </h3>
                  <button type="button" onClick={() => setEditingBooking(null)} className="text-stone-500 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Customer Name</label>
                    <input
                      type="text"
                      required
                      value={editingBooking.name}
                      onChange={(e) => setEditingBooking({ ...editingBooking, name: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 rounded text-white font-sans focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Customer Email</label>
                    <input
                      type="email"
                      required
                      value={editingBooking.email}
                      onChange={(e) => setEditingBooking({ ...editingBooking, email: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 rounded text-white font-mono focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1 font-bold col-span-1">Customer Phone</label>
                    <input
                      type="text"
                      value={editingBooking.phone}
                      onChange={(e) => setEditingBooking({ ...editingBooking, phone: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 rounded text-white font-mono focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Pick Up Address</label>
                    <input
                      type="text"
                      required
                      value={editingBooking.pickupAddress}
                      onChange={(e) => setEditingBooking({ ...editingBooking, pickupAddress: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 rounded text-white font-sans focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Drop Off Address</label>
                    <input
                      type="text"
                      required
                      value={editingBooking.dropoffAddress}
                      onChange={(e) => setEditingBooking({ ...editingBooking, dropoffAddress: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 rounded text-white font-sans focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Date</label>
                    <input
                      type="date"
                      required
                      value={editingBooking.pickupDate}
                      onChange={(e) => setEditingBooking({ ...editingBooking, pickupDate: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 rounded text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Time</label>
                    <input
                      type="time"
                      required
                      value={editingBooking.pickupTime}
                      onChange={(e) => setEditingBooking({ ...editingBooking, pickupTime: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 rounded text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Passenger Bags</label>
                    <input
                      type="number"
                      required
                      value={editingBooking.luggageCount}
                      onChange={(e) => setEditingBooking({ ...editingBooking, luggageCount: Number(e.target.value) })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 rounded text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Trips Total Bill ($)</label>
                    <input
                      type="number"
                      required
                      value={editingBooking.totalCost}
                      onChange={(e) => setEditingBooking({ ...editingBooking, totalCost: Number(e.target.value) })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 rounded text-white font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-2 uppercase font-mono text-xs">
                  <button type="button" onClick={() => setEditingBooking(null)} className="px-4 py-2 border border-stone-800 rounded text-stone-400">
                    Discard Changes
                  </button>
                  <button type="submit" className="px-5 py-2 bg-amber-500 rounded text-stone-950 font-bold">
                    Save Operations Update
                  </button>
                </div>
              </form>
            )}

            {/* Bookings Feed Table List */}
            {filteredBookings.length === 0 ? (
              <div className="bg-stone-900 border border-stone-850 text-center py-16 px-6 rounded-2xl">
                <FileText className="w-12 h-12 text-stone-605 mx-auto opacity-50 mb-4" />
                <h3 className="text-base font-bold text-white uppercase font-display">No Reservation logs found</h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto font-sans leading-relaxed mt-1">
                  There are currently no active bookings matching this filter. Switch to Diagnostics and generate mocks to test.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Desktop view */}
                <div className="hidden md:block bg-stone-900 border border-stone-850 rounded-xl overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse font-sans text-xs">
                      <thead>
                        <tr className="bg-stone-950 text-stone-400 font-mono text-[10px] tracking-wider uppercase border-b border-stone-850">
                          <th className="py-4 px-6">ID & Status</th>
                          <th className="py-4 px-6">VVIP Passenger</th>
                          <th className="py-4 px-6">Charter Route</th>
                          <th className="py-4 px-6 font-mono text-center">Date & billing</th>
                          <th className="py-4 px-6">Assigned Chauffeur</th>
                          <th className="py-4 px-6 text-right">Dispatch Controls</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-850/60">
                        {filteredBookings.map((b) => {
                          const vObj = fleet.find((v) => v.id === b.vehicleId);
                          
                          return (
                            <tr key={b.id} className="hover:bg-stone-950/40 transition-colors">
                              
                              {/* ID badge & status */}
                              <td className="py-4 px-6 space-y-1.5 shrink-0 align-top">
                                <span className="font-mono text-xs font-bold text-amber-500 block">{b.code || "BK-VIP"}</span>
                                <div>
                                  {b.status === "confirmed" && (
                                    <span className="inline-flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-mono uppercase px-2 py-0.5 rounded">
                                      Confirmed
                                    </span>
                                  )}
                                  {b.status === "chauffeur_assigned" && (
                                    <span className="inline-flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-mono uppercase px-2 py-0.5 rounded">
                                      Assigned
                                    </span>
                                  )}
                                  {b.status === "completed" && (
                                    <span className="inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-mono uppercase px-2 py-0.5 rounded">
                                      Complete
                                    </span>
                                  )}
                                  {b.status === "cancelled" && (
                                    <span className="inline-flex items-center gap-1 bg-stone-950 border border-stone-850 text-stone-500 text-[10px] font-mono uppercase px-2 py-0.5 rounded">
                                      Cancelled
                                    </span>
                                  )}
                                </div>
                                <span className="text-[9px] text-stone-500 font-mono block">Class: {b.serviceType.replace("-", " ").toUpperCase()}</span>
                              </td>

                              {/* Client Person details */}
                              <td className="py-4 px-6 align-top">
                                <h4 className="text-white font-bold leading-snug">{b.name}</h4>
                                <p className="text-stone-400 font-mono text-[10px] mt-0.5">{b.email}</p>
                                <p className="text-stone-500 text-[10px] mt-0.5">{b.phone || "No direct phone"}</p>
                              </td>

                              {/* Routing block */}
                              <td className="py-4 px-6 align-top max-w-[220px]">
                                <div className="flex items-start gap-1 text-stone-300 leading-normal pl-3 relative border-l border-stone-800">
                                  <span className="absolute -left-1 top-1 h-2 w-2 rounded-full bg-amber-500" />
                                  <span className="text-[11px]"><strong>Pick Up:</strong> {b.pickupAddress}</span>
                                </div>
                                <div className="flex items-start gap-1 text-stone-300 leading-normal pl-3 relative border-l border-stone-800 mt-2">
                                  <span className="absolute -left-1 top-1.5 h-2 w-2 rounded-full bg-emerald-500" />
                                  <span className="text-[11px]"><strong>Drop Off:</strong> {b.dropoffAddress}</span>
                                </div>
                                <span className="text-[10px] font-mono text-stone-400 block mt-2 text-right">
                                  Auto selection: <strong className="text-white">{vObj ? vObj.name : "Mercedes Sedan"}</strong>
                                </span>
                              </td>

                              {/* DateTime & Cost */}
                              <td className="py-4 px-6 text-center align-top whitespace-nowrap">
                                <div className="text-stone-300 font-mono">{b.pickupDate}</div>
                                <div className="text-stone-500 font-mono text-[10px] mt-0.5">Time: <strong className="text-white">{b.pickupTime}</strong></div>
                                {b.hourlyHours && <div className="text-amber-500/80 text-[10px] font-mono mt-0.5">Rent: {b.hourlyHours} Hours</div>}
                                <div className="text-amber-500 font-mono font-bold mt-2 text-sm">${b.totalCost} USD</div>
                              </td>

                              {/* Chauffeur dynamic pick drop select */}
                              <td className="py-4 px-6 align-top min-w-[180px]">
                                <select
                                  value={b.chauffeurId || ""}
                                  onChange={(e) => handleAssignDriver(b.id, e.target.value)}
                                  className="w-full bg-stone-950 border border-stone-850 p-2 text-[11px] text-white rounded focus:outline-none focus:border-amber-500 font-mono"
                                >
                                  <option value="">--- UNASSIGNED ---</option>
                                  {chauffeurs.map((c) => (
                                    <option key={c.id} value={c.id}>
                                      {c.name} ({c.trips} trips)
                                    </option>
                                  ))}
                                </select>

                                {b.chauffeurId && (
                                  <div className="flex items-center gap-1.5 mt-2 text-[10px]">
                                    <span className="flex h-1.5 w-1.5 relative shrink-0">
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                                    </span>
                                    <span className="text-emerald-450 uppercase font-bold tracking-wider font-mono">Duty Dispatched</span>
                                  </div>
                                )}
                              </td>

                              {/* Dispatch status actions selectors */}
                              <td className="py-4 px-6 align-top text-right space-y-2">
                                <div className="flex justify-end gap-1.5">
                                  <button
                                    onClick={() => setEditingBooking(b)}
                                    className="p-1.5 border border-stone-800 bg-stone-950 hover:bg-stone-900 text-stone-400 hover:text-white rounded"
                                    title="Edit full booking details"
                                  >
                                    <Edit className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteBooking(b.id)}
                                    className="p-1.5 border border-rose-950 bg-rose-955/20 hover:bg-rose-950/50 text-rose-455 rounded"
                                    title="Cancel trip and hard-delete"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <div className="flex flex-col gap-1 w-full pt-1.5 border-t border-stone-850/40">
                                  {b.status !== "completed" && b.status !== "cancelled" && (
                                    <button
                                      onClick={() => handleChangeStatus(b.id, "completed")}
                                      className="w-full bg-emerald-600 hover:bg-emerald-500 font-bold uppercase font-mono text-[9px] text-stone-950 py-1 rounded transition-colors"
                                    >
                                      Mark Complete
                                    </button>
                                  )}
                                  {b.status !== "cancelled" && b.status !== "completed" && (
                                    <button
                                      onClick={() => handleChangeStatus(b.id, "cancelled")}
                                      className="w-full bg-stone-850 hover:bg-stone-800 font-mono text-[9px] text-stone-400 py-1 rounded"
                                    >
                                      Cancel Seat
                                    </button>
                                  )}
                                  {b.status === "cancelled" && (
                                    <button
                                      onClick={() => handleChangeStatus(b.id, "confirmed")}
                                      className="w-full bg-amber-500/20 border border-amber-500/30 font-mono text-[9px] text-amber-550 hover:bg-amber-500/30 py-1 rounded"
                                    >
                                      Re-instate
                                    </button>
                                  )}
                                </div>
                              </td>

                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Mobile view cards */}
                <div className="block md:hidden space-y-4">
                  {filteredBookings.map((b) => {
                    const vObj = fleet.find((v) => v.id === b.vehicleId);
                    return (
                      <div key={b.id} className="bg-stone-900 border border-stone-850 rounded-xl p-4 space-y-4 shadow-md font-sans text-xs">
                        {/* Title and status wrapper */}
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-mono text-xs font-bold text-amber-500 block">{b.code || "BK-VIP"}</span>
                            <span className="text-[10px] text-stone-500 font-mono">Class: {b.serviceType.replace("-", " ").toUpperCase()}</span>
                          </div>
                          <div>
                            {b.status === "confirmed" && (
                              <span className="inline-flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-mono uppercase px-2 py-0.5 rounded">
                                Confirmed
                              </span>
                            )}
                            {b.status === "chauffeur_assigned" && (
                              <span className="inline-flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-mono uppercase px-2 py-0.5 rounded">
                                Assigned
                              </span>
                            )}
                            {b.status === "completed" && (
                              <span className="inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-505 text-[10px] font-mono uppercase px-2 py-0.5 rounded">
                                Complete
                              </span>
                            )}
                            {b.status === "cancelled" && (
                              <span className="inline-flex items-center gap-1 bg-stone-950 border border-stone-850 text-stone-500 text-[10px] font-mono uppercase px-2 py-0.5 rounded">
                                Cancelled
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Person details */}
                        <div className="bg-stone-950/40 p-3 rounded-lg border border-stone-850/40 space-y-1">
                          <h4 className="text-white font-bold">{b.name}</h4>
                          <p className="text-stone-404 font-mono text-[10px]">{b.email} &bull; {b.phone || "No phone"}</p>
                        </div>

                        {/* Routes detail */}
                        <div className="space-y-2">
                          <div className="flex items-start gap-2 text-stone-300 leading-normal pl-3 relative border-l border-stone-850">
                            <span className="absolute -left-1 top-1 h-2 w-2 rounded-full bg-amber-500" />
                            <span><strong className="text-[10px] font-mono text-stone-500 uppercase">Pick Up:</strong> {b.pickupAddress}</span>
                          </div>
                          <div className="flex items-start gap-2 text-stone-300 leading-normal pl-3 relative border-l border-stone-850">
                            <span className="absolute -left-1 top-1.5 h-2 w-2 rounded-full bg-emerald-500" />
                            <span><strong className="text-[10px] font-mono text-stone-500 uppercase">Drop Off:</strong> {b.dropoffAddress}</span>
                          </div>
                          <div className="text-[10px] font-mono text-stone-400">
                            Car selection: <strong className="text-white">{vObj ? vObj.name : "Mercedes Sedan"}</strong>
                          </div>
                        </div>

                        {/* Date, Time, Billing */}
                        <div className="grid grid-cols-2 gap-2 bg-stone-950/60 p-2 border border-stone-850/40 rounded-lg text-center font-mono text-[11px]">
                          <div>
                            <span className="text-[9px] text-stone-500 block uppercase">Scheduled</span>
                            <strong className="text-white">{b.pickupDate}</strong>
                            <span className="text-[10px] text-stone-400 block">@ {b.pickupTime}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-stone-500 block uppercase">Billing Receipt</span>
                            <strong className="text-amber-500 block text-xs mt-0.5">${b.totalCost} USD</strong>
                          </div>
                        </div>

                        {/* Driver assigner selection */}
                        <div className="space-y-1">
                          <label className="block text-[10px] font-mono text-stone-400 uppercase font-bold">Assign Chauffeur</label>
                          <select
                            value={b.chauffeurId || ""}
                            onChange={(e) => handleAssignDriver(b.id, e.target.value)}
                            className="w-full bg-stone-950 border border-stone-850 p-2.5 text-xs text-white rounded focus:outline-none focus:border-amber-500 font-mono"
                          >
                            <option value="">--- UNASSIGNED ---</option>
                            {chauffeurs.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name} ({c.trips} trips)
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Control buttons */}
                        <div className="flex flex-col gap-2 pt-2 border-t border-stone-850/60">
                          {/* Top row main status toggler buttons */}
                          <div className="flex gap-2">
                            {b.status !== "completed" && b.status !== "cancelled" && (
                              <button
                                onClick={() => handleChangeStatus(b.id, "completed")}
                                className="flex-1 bg-emerald-600 hover:bg-emerald-500 font-bold uppercase font-mono text-[10px] text-stone-950 py-2 rounded transition-colors text-center"
                              >
                                Mark Complete
                              </button>
                            )}
                            {b.status !== "cancelled" && b.status !== "completed" && (
                              <button
                                onClick={() => handleChangeStatus(b.id, "cancelled")}
                                className="flex-1 bg-stone-800 hover:bg-stone-750 font-mono text-[10px] text-stone-300 py-2 rounded text-center"
                              >
                                Cancel Seat
                              </button>
                            )}
                            {b.status === "cancelled" && (
                              <button
                                onClick={() => handleChangeStatus(b.id, "confirmed")}
                                className="flex-1 bg-amber-500/20 border border-amber-500/30 font-mono text-[10px] text-amber-500 hover:bg-amber-500/30 py-2 rounded text-center"
                              >
                                Re-instate
                              </button>
                            )}
                          </div>

                          {/* Secondary profile modification operations */}
                          <div className="flex justify-between items-center gap-2 pt-1">
                            <span className="text-[10px] text-stone-500 font-mono uppercase">ID: {b.id.substring(0, 8)}</span>
                            <div className="flex gap-1">
                              <button
                                onClick={() => setEditingBooking(b)}
                                className="flex items-center gap-1 bg-stone-950 hover:bg-stone-900 border border-stone-800 p-2 rounded text-stone-300"
                                title="Edit booking details"
                              >
                                <Edit className="w-3.5 h-3.5 text-stone-400" />
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteBooking(b.id)}
                                className="flex items-center bg-rose-950/20 border border-rose-950 hover:bg-rose-950/40 p-2 rounded text-rose-400"
                                title="Delete registration"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ======================= TAB CONTENT: FLEET INVENTORY ======================= */}
        {activeTab === "fleet" && (
          <div className="space-y-6">
            
            {/* Garage Action row */}
            <div className="flex justify-between items-center bg-stone-900 p-4 border border-stone-850/60 rounded-xl">
              <span className="text-xs font-mono text-stone-400">Manage and commission new high-end private luxury vehicles ({fleet.length} active units)</span>
              <button
                onClick={() => setIsAddingVehicle(!isAddingVehicle)}
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 px-4 py-2 rounded text-xs font-bold uppercase font-sans flex items-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                Commission New Car
              </button>
            </div>

            {/* Adding Vehicle Form drawer */}
            {isAddingVehicle && (
              <form onSubmit={handleAddVehicle} className="bg-stone-905 border border-amber-500/30 p-6 rounded-xl space-y-4 animate-fadeIn text-xs font-sans">
                <div className="flex justify-between items-center border-b border-stone-850 pb-2">
                  <h3 className="text-sm font-bold uppercase text-white font-display">
                    Commission New Private Fleet Vehicle
                  </h3>
                  <button type="button" onClick={() => setIsAddingVehicle(false)} className="text-stone-500 hover:text-white">
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-450 uppercase mb-1">Vehicle Unique Identifier (slug)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. rolls-ghost"
                      value={newVehicle.id}
                      onChange={(e) => setNewVehicle({ ...newVehicle, id: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-450 uppercase mb-1 font-bold">Trade Brand Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rolls-Royce Ghost"
                      value={newVehicle.name}
                      onChange={(e) => setNewVehicle({ ...newVehicle, name: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-450 uppercase mb-1">Standard Body Class Category</label>
                    <select
                      value={newVehicle.type}
                      onChange={(e) => setNewVehicle({ ...newVehicle, type: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:ring-0"
                    >
                      <option value="Executive Sedan">Executive Sedan</option>
                      <option value="Luxury SUV">Luxury SUV</option>
                      <option value="Elite Limousine">Elite Limousine</option>
                      <option value="Executive Sprinter">Executive Sprinter</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-8">
                    <label className="block text-[10px] font-mono text-stone-450 uppercase mb-1">Promotional Description Bio</label>
                    <textarea
                      rows={2}
                      placeholder="Peak elite standard specifications, leather seating massage setups, acoustic noise insulation detailings..."
                      value={newVehicle.description}
                      onChange={(e) => setNewVehicle({ ...newVehicle, description: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none resize-none"
                    />
                  </div>
                  <div className="md:col-span-4 grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-stone-450 uppercase mb-1">Hourly rate ($)</label>
                      <input
                        type="number"
                        required
                        value={newVehicle.hourlyRate}
                        onChange={(e) => setNewVehicle({ ...newVehicle, hourlyRate: Number(e.target.value) })}
                        className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-stone-450 uppercase mb-1">Rating score</label>
                      <input
                        type="number"
                        step={0.1}
                        max={5}
                        required
                        value={newVehicle.rating}
                        onChange={(e) => setNewVehicle({ ...newVehicle, rating: Number(e.target.value) })}
                        className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-450 uppercase mb-1">Exterior Showcase Photo (URL)</label>
                    <input
                      type="text"
                      placeholder="e.g. https://images.unsplash.com/..."
                      value={newVehicle.image}
                      onChange={(e) => setNewVehicle({ ...newVehicle, image: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Max Passenger Capacity</label>
                    <input
                      type="number"
                      required
                      value={newVehicle.passengers}
                      onChange={(e) => setNewVehicle({ ...newVehicle, passengers: Number(e.target.value) })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Max Luggage Bags Capacity</label>
                    <input
                      type="number"
                      required
                      value={newVehicle.luggage}
                      onChange={(e) => setNewVehicle({ ...newVehicle, luggage: Number(e.target.value) })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Specs Bullet tags (separated by comma)</label>
                    <input
                      type="text"
                      placeholder="e.g. 6.7L V12 Twin-Turbo, Self-Leveling Air-Ride, Starlight Headliner"
                      value={newVehicle.specsText}
                      onChange={(e) => setNewVehicle({ ...newVehicle, specsText: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Rear Cabin Amenities (separated by comma)</label>
                    <input
                      type="text"
                      placeholder="e.g. Crystal Mini-bar Champagne, Privacy Electric Curtain, High-speed Satellite Wi-Fi"
                      value={newVehicle.featuresText}
                      onChange={(e) => setNewVehicle({ ...newVehicle, featuresText: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-2 uppercase font-mono text-xs">
                  <button type="button" onClick={() => setIsAddingVehicle(false)} className="px-4 py-2 border border-stone-800 rounded text-stone-400">
                    Cancel Commissioning
                  </button>
                  <button type="submit" className="px-5 py-2 bg-amber-500 rounded text-stone-950 font-bold">
                    Instate Active Fleet Carriage
                  </button>
                </div>
              </form>
            )}

            {/* Fleet List Cards display */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fleet.map((car) => (
                <div key={car.id} className="bg-stone-900 border border-stone-850 rounded-xl overflow-hidden p-5 flex flex-col justify-between">
                  <div className="flex gap-4">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-24 h-20 object-cover rounded-lg border border-stone-800 shrink-0"
                    />
                    <div className="space-y-1.5 min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">{car.type}</span>
                      <h4 className="text-md font-bold text-white uppercase truncate font-display">{car.name}</h4>
                      <p className="text-[10px] text-stone-500 font-sans line-clamp-1">{car.description}</p>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-b border-stone-850/60 py-3 grid grid-cols-3 text-[10px] font-mono text-stone-400 text-center">
                    <div>Capacity: <strong className="text-white block mt-0.5">{car.passengers} Pax</strong></div>
                    <div>Luggage: <strong className="text-white block mt-0.5">{car.luggage} bags</strong></div>
                    <div>Rate/Hr: <strong className="text-amber-500 block mt-0.5">${car.hourlyRate}/Hr</strong></div>
                  </div>

                  <div className="mt-4 flex justify-between items-center text-[10px] font-mono uppercase">
                    <span className="text-stone-500">ID: {car.id}</span>
                    <button
                      onClick={() => handleDeleteVehicle(car.id)}
                      className="text-stone-500 hover:text-rose-400 transition-colors flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Decommission Carriage
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================= TAB CONTENT: CHAUFFEURS DECK ======================= */}
        {activeTab === "chauffeurs" && (
          <div className="space-y-6">
            
            {/* Chauffeurs Action row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-stone-900 p-4 border border-stone-850/60 rounded-xl">
              <div>
                <h3 className="text-sm font-bold uppercase text-white font-display">Certified Chauffeurs Status Desk</h3>
                <span className="text-xs font-mono text-stone-400">Manage elite background-vetted master-chauffeurs ({chauffeurs.length} drivers, with live assignment status)</span>
              </div>
              <button
                onClick={() => {
                  setIsAddingChauffeur(!isAddingChauffeur);
                  setEditingChauffeur(null);
                }}
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 px-4 py-2 rounded text-xs font-bold uppercase font-sans flex items-center gap-1.5 self-stretch sm:self-auto justify-center"
              >
                <PlusCircle className="w-4 h-4" />
                Vet New Elite Driver
              </button>
            </div>

            {/* Adding driver form */}
            {isAddingChauffeur && (
              <form onSubmit={handleAddChauffeur} className="bg-stone-900 border border-amber-500/30 p-6 rounded-xl space-y-4 animate-fadeIn text-xs font-sans">
                <div className="flex justify-between items-center border-b border-stone-850 pb-2">
                  <h3 className="text-sm font-bold uppercase text-white font-display flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Record New Certified Chauffeur Elite credentials
                  </h3>
                  <button type="button" onClick={() => setIsAddingChauffeur(false)} className="text-stone-500 hover:text-white">
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Chauffeur ID (slug, lowercase)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ch-sterling"
                      value={newChauffeur.id}
                      onChange={(e) => setNewChauffeur({ ...newChauffeur, id: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1 font-bold">Chauffeur Full Legal Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alexander Vance Sterling"
                      value={newChauffeur.name}
                      onChange={(e) => setNewChauffeur({ ...newChauffeur, name: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Showcase Portrait (URL)</label>
                    <input
                      type="text"
                      placeholder="e.g. https://images.unsplash.com/..."
                      value={newChauffeur.image}
                      onChange={(e) => setNewChauffeur({ ...newChauffeur, image: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-sans focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-8">
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Roster Biography Vetting overview</label>
                    <textarea
                      rows={2}
                      placeholder="Former executive escort driver with certifications in precision security defensive maneuvers..."
                      value={newChauffeur.bio}
                      onChange={(e) => setNewChauffeur({ ...newChauffeur, bio: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none resize-none focus:border-amber-500"
                    />
                  </div>
                  <div className="md:col-span-4 grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Starting Trips count</label>
                      <input
                        type="number"
                        required
                        value={newChauffeur.trips}
                        onChange={(e) => setNewChauffeur({ ...newChauffeur, trips: Number(e.target.value) })}
                        className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-mono focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Standard Rating score</label>
                      <input
                        type="number"
                        step={0.1}
                        max={5}
                        required
                        value={newChauffeur.rating}
                        onChange={(e) => setNewChauffeur({ ...newChauffeur, rating: Number(e.target.value) })}
                        className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-mono focus:border-amber-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1 font-bold">Duty Contact Phone</label>
                    <input
                      type="text"
                      placeholder="e.g. +1 (310) 902-1445"
                      value={newChauffeur.phone}
                      onChange={(e) => setNewChauffeur({ ...newChauffeur, phone: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1 font-bold">Commercial License Number (CDL)</label>
                    <input
                      type="text"
                      placeholder="e.g. CDL-TX-89211"
                      value={newChauffeur.licenseNumber}
                      onChange={(e) => setNewChauffeur({ ...newChauffeur, licenseNumber: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Status</label>
                    <select
                      value={newChauffeur.status}
                      onChange={(e) => setNewChauffeur({ ...newChauffeur, status: e.target.value as any })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="active">Active (On Duty)</option>
                      <option value="resting">Resting (Standby)</option>
                      <option value="suspended">Suspended (Off Duty)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Assigned Standard Vehicle</label>
                    <select
                      value={newChauffeur.assignedVehicleId}
                      onChange={(e) => setNewChauffeur({ ...newChauffeur, assignedVehicleId: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="">-- No Standard Vehicle --</option>
                      {fleet.map((car) => (
                        <option key={car.id} value={car.id}>{car.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Rookie Specialties tags (separated by comma)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Defensive Guarding Routing, Airport protocols, Advanced VIP Escort, Multilingual"
                    value={newChauffeur.specialtiesText}
                    onChange={(e) => setNewChauffeur({ ...newChauffeur, specialtiesText: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2 uppercase font-mono text-xs">
                  <button type="button" onClick={() => setIsAddingChauffeur(false)} className="px-4 py-2 border border-stone-800 rounded text-stone-400">
                    Discard Candidate
                  </button>
                  <button type="submit" className="px-5 py-2 bg-amber-500 rounded text-stone-950 font-bold hover:bg-amber-400 transition-colors">
                    Approve and list Chauffeur Elite
                  </button>
                </div>
              </form>
            )}

            {/* Editing driver form overlay */}
            {editingChauffeur && (
              <form onSubmit={handleSaveChauffeurEdit} className="bg-stone-900 border border-amber-500/50 p-6 rounded-xl space-y-4 animate-scaleIn text-xs font-sans">
                <div className="flex justify-between items-center border-b border-stone-850 pb-2">
                  <h3 className="text-sm font-bold uppercase text-white font-display flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Modify Certified Chauffeur: <span className="font-mono text-amber-500">{editingChauffeur.name}</span>
                  </h3>
                  <button type="button" onClick={() => setEditingChauffeur(null)} className="text-stone-500 hover:text-white">
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1 font-bold">Chauffeur Legal Name</label>
                    <input
                      type="text"
                      required
                      value={editingChauffeur.name}
                      onChange={(e) => setEditingChauffeur({ ...editingChauffeur, name: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Showcase Portrait (URL)</label>
                    <input
                      type="text"
                      required
                      value={editingChauffeur.image}
                      onChange={(e) => setEditingChauffeur({ ...editingChauffeur, image: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-sans focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-8">
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Roster Biography Vetting overview</label>
                    <textarea
                      rows={2}
                      value={editingChauffeur.bio}
                      onChange={(e) => setEditingChauffeur({ ...editingChauffeur, bio: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none resize-none focus:border-amber-500"
                    />
                  </div>
                  <div className="md:col-span-4 grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1 font-bold">Total Trips completed</label>
                      <input
                        type="number"
                        required
                        value={editingChauffeur.trips}
                        onChange={(e) => setEditingChauffeur({ ...editingChauffeur, trips: Number(e.target.value) })}
                        className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-mono focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Customer Rating score</label>
                      <input
                        type="number"
                        step={0.1}
                        max={5}
                        required
                        value={editingChauffeur.rating}
                        onChange={(e) => setEditingChauffeur({ ...editingChauffeur, rating: Number(e.target.value) })}
                        className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none font-mono focus:border-amber-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1 font-bold">Duty Contact Phone</label>
                    <input
                      type="text"
                      required
                      value={editingChauffeur.phone || ""}
                      onChange={(e) => setEditingChauffeur({ ...editingChauffeur, phone: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1 font-bold font-mono">CDL Certificate License Code</label>
                    <input
                      type="text"
                      required
                      value={editingChauffeur.licenseNumber || ""}
                      onChange={(e) => setEditingChauffeur({ ...editingChauffeur, licenseNumber: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Duty Status Match</label>
                    <select
                      value={editingChauffeur.status || "active"}
                      onChange={(e) => setEditingChauffeur({ ...editingChauffeur, status: e.target.value as any })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="active">Active (On Duty)</option>
                      <option value="resting">Resting (Standby)</option>
                      <option value="suspended">Suspended (Off Duty)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Standard Linked Vehicle</label>
                    <select
                      value={editingChauffeur.assignedVehicleId || ""}
                      onChange={(e) => setEditingChauffeur({ ...editingChauffeur, assignedVehicleId: e.target.value || undefined })}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="">-- No Standard Vehicle --</option>
                      {fleet.map((car) => (
                        <option key={car.id} value={car.id}>{car.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Driver Specialties list (separated by comma)</label>
                  <input
                    type="text"
                    required
                    value={editingChauffeur.specialties.join(", ")}
                    onChange={(e) => setEditingChauffeur({ ...editingChauffeur, specialties: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })}
                    className="w-full bg-stone-950 border border-stone-850 p-2 text-xs rounded text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2 uppercase font-mono text-xs">
                  <button type="button" onClick={() => setEditingChauffeur(null)} className="px-4 py-2 border border-stone-800 rounded text-stone-400">
                    Discard Modifications
                  </button>
                  <button type="submit" className="px-5 py-2 bg-amber-500 rounded text-stone-950 font-bold hover:bg-amber-400 transition-colors">
                    Commit Updates
                  </button>
                </div>
              </form>
            )}

            {/* Chauffeurs List Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
              {chauffeurs.map((driver) => {
                // Find list of active trips assigned to this specific chauffeur
                const activeTripsAssigned = bookings.filter(
                  (b) => b.chauffeurId === driver.id && (b.status === "confirmed" || b.status === "chauffeur_assigned")
                );

                // Find matching standard vehicle
                const linkedVehicle = fleet.find((v) => v.id === (driver.assignedVehicleId || ""));

                // Safeguard values
                const currentPhone = driver.phone || "+1 (555) 304-9844";
                const currentLicense = driver.licenseNumber || "TX-CDL-322199";
                const currentStatus = driver.status || "active";

                return (
                  <div key={driver.id} className="bg-stone-900 border border-stone-850 rounded-xl overflow-hidden shadow-lg flex flex-col justify-between">
                    <div>
                      {/* Driver Showcase Header photo and state indicators */}
                      <div className="h-48 relative bg-stone-950 overflow-hidden group">
                        <img
                          src={driver.image}
                          alt={driver.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 duration-500 transition-all"
                        />
                        
                        {/* Live availability badge with shine dots */}
                        <div className="absolute top-3 left-3 flex gap-1 items-center">
                          {currentStatus === "active" && (
                            <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono uppercase px-2 py-1 rounded-full backdrop-blur-md">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              On Duty (Active)
                            </span>
                          )}
                          {currentStatus === "resting" && (
                            <span className="inline-flex items-center gap-1.5 bg-amber-500/15 border border-amber-500/30 text-amber-500 text-[10px] font-mono uppercase px-2 py-1 rounded-full backdrop-blur-md">
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                              Resting (Standby)
                            </span>
                          )}
                          {currentStatus === "suspended" && (
                            <span className="inline-flex items-center gap-1.5 bg-rose-500/15 border border-rose-500/30 text-rose-450 text-[10px] font-mono uppercase px-2 py-1 rounded-full backdrop-blur-md">
                              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                              Off Duty (Suspended)
                            </span>
                          )}
                        </div>

                        <div className="absolute top-3 right-3 bg-stone-950/80 border border-amber-500/35 px-2.5 py-0.5 text-[9px] font-mono text-amber-500 uppercase rounded backdrop-blur-md tracking-wider">
                          ★ {driver.rating.toFixed(1)} / 5.0
                        </div>

                        {/* Hover Overlay with basic stats */}
                        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-transparent p-4 pt-12">
                          <h4 className="text-base sm:text-lg font-bold uppercase text-white font-display leading-tight">{driver.name}</h4>
                          <span className="text-[10px] font-mono text-stone-400 block mt-0.5">Duty Call ID: <strong className="text-white font-normal font-mono">{driver.id}</strong></span>
                        </div>
                      </div>

                      {/* Driver Contact & Admin information section */}
                      <div className="p-4 space-y-4">
                        {/* Quick metrics */}
                        <div className="grid grid-cols-2 gap-2 text-[10.5px] font-mono text-stone-400 border-b border-stone-850 pb-3">
                          <div>
                            <span className="text-stone-500 text-[9px] block uppercase">Trips Completed</span>
                            <strong className="text-white text-xs">{driver.trips} Total Escorts</strong>
                          </div>
                          <div>
                            <span className="text-stone-500 text-[9px] block uppercase">Live Assignment</span>
                            <strong className={`text-xs ${activeTripsAssigned.length > 0 ? "text-amber-500 font-bold" : "text-stone-450 font-normal"}`}>
                              {activeTripsAssigned.length} Scheduled {activeTripsAssigned.length === 1 ? "Trip" : "Rides"}
                            </strong>
                          </div>
                        </div>

                        <p className="text-[11.5px] text-stone-400 leading-relaxed italic">{driver.bio}</p>

                        {/* Driver details list */}
                        <div className="space-y-1.5 text-[10.5px] font-mono text-stone-400 bg-stone-950/60 p-2.5 border border-stone-850/40 rounded-lg">
                          <div className="flex justify-between">
                            <span className="text-stone-500 uppercase text-[9px]">Duty Contact:</span>
                            <span className="text-stone-300 font-bold">{currentPhone}</span>
                          </div>
                          <div className="flex justify-between border-t border-stone-850/30 pt-1">
                            <span className="text-stone-500 uppercase text-[9px]">CDL Credentials:</span>
                            <span className="text-stone-300 font-bold">{currentLicense}</span>
                          </div>
                          <div className="flex justify-between border-t border-stone-850/30 pt-1">
                            <span className="text-stone-500 uppercase text-[9px]">Assigned Asset:</span>
                            <span className="text-stone-300 truncate max-w-[130px]" title={linkedVehicle ? linkedVehicle.name : "None assigned"}>
                              🚗 {linkedVehicle ? linkedVehicle.name : "None assigned"}
                            </span>
                          </div>
                        </div>

                        {/* Driver specialties listing */}
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono text-stone-500 uppercase block tracking-wider">Certified Specialties</span>
                          <div className="flex flex-wrap gap-1">
                            {driver.specialties.map((spec, sIdx) => (
                              <span key={sIdx} className="text-[9.5px] font-sans text-stone-300 bg-stone-850 border border-stone-800 px-2 py-0.5 rounded">
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Active trip codes diagnostic block */}
                        {activeTripsAssigned.length > 0 && (
                          <div className="space-y-1.5 border-t border-stone-850/40 pt-3">
                            <span className="text-[9px] font-mono text-amber-500 uppercase font-bold block tracking-wider">Live Active Trip Dispatches:</span>
                            <div className="space-y-1">
                              {activeTripsAssigned.map((at) => (
                                <div key={at.id} className="flex justify-between items-center text-[10px] font-mono bg-stone-950 p-1 rounded border border-amber-500/25">
                                  <span className="text-white font-bold">{at.code}</span>
                                  <span className="text-stone-400 font-sans truncate max-w-[150px]">{at.pickupAddress.split(",")[0]} ➔ {at.dropoffAddress.split(",")[0]}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Footer Operations actions bar */}
                    <div className="p-4 border-t border-stone-850/60 bg-stone-950/20 flex gap-2 font-mono">
                      <button
                        onClick={() => {
                          setEditingChauffeur(driver);
                          setIsAddingChauffeur(false);
                        }}
                        className="flex-1 border border-stone-800 bg-stone-900/50 hover:bg-stone-800 text-stone-300 text-xs font-bold py-2 rounded transition-colors uppercase flex justify-center items-center gap-1.5"
                      >
                        <Edit className="w-3.5 h-3.5 text-stone-400" />
                        Edit Profile
                      </button>
                      <button
                        onClick={() => handleDeleteChauffeur(driver.id)}
                        className="border border-rose-950/30 hover:border-rose-900/50 hover:bg-rose-500/10 text-rose-450 p-2 rounded transition-colors"
                        title="Delist and remove database driver record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        )}

        {/* ======================= TAB CONTENT: DIAGNOSTICS & SIMULATION ======================= */}
        {activeTab === "system" && (
          <div className="space-y-6">
            <div className="bg-stone-900 p-6 border border-stone-850 rounded-xl space-y-4">
              <h3 className="text-base font-bold uppercase font-display text-white">Console Operations Simulator</h3>
              <p className="text-xs text-stone-400 leading-relaxed font-sans">
                The database is built on dynamic local storage sandboxes. If you are starting fresh, your operations dashboard is empty. 
                Use these tools to override manual states, trigger realistic stress-tests, or flush bookings immediately.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <button
                  onClick={handleGenerateMocks}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 p-4 rounded-lg font-bold text-xs uppercase flex items-center justify-center gap-2 shadow-lg shadow-amber-500/5 duration-150 transition-all font-sans"
                >
                  <Shuffle className="w-4 h-4" />
                  Generate 4 Realistic VVIP Bookings
                </button>

                <button
                  onClick={handleClearBookings}
                  className="border border-rose-500/30 hover:bg-rose-500/10 text-rose-450 p-4 rounded-lg font-mono text-xs uppercase flex items-center justify-center gap-2 duration-155 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Wipe reservation database (Flush Storage)
                </button>
              </div>

              <div className="border-t border-stone-850 pt-5 mt-4 space-y-2 font-mono text-[10px] text-stone-500 leading-relaxed">
                <div>SYSTEM INGRESS STATUS: <strong className="text-emerald-500 uppercase">● ONLINE (PORT 3000)</strong></div>
                <div>AUTONOMOUS DISPATCH SYSTEM: <strong className="text-emerald-555">● ENGAGED ACTIVE (7s DELAY CHAUFFEUR ASSIGNMENT SERVICE)</strong></div>
                <div>LOCAL PERSISTENCE IDENTIFIER: <span className="text-stone-405 italic underline">localStorage('95star_bookings')</span></div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
