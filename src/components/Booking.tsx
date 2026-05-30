import React, { useState, useEffect } from "react";
import { SERVICES_LIST } from "../data";
import { getFleet, getChauffeurs } from "../lib/dataService";
import { Booking as BookingType, AmenitySelection, Vehicle, Chauffeur } from "../types";
import { motion } from "motion/react";
import { Calendar, Clock, MapPin, User, Briefcase, Check, ArrowRight, ShieldCheck, CreditCard, ChevronRight, CheckCircle, Map, Printer, AlertCircle } from "lucide-react";

interface BookingProps {
  setPath: (path: string) => void;
  bookingPrefill: any;
  clearBookingPrefill: () => void;
  userEmail: string;
  isLoggedIn: boolean;
}

export default function Booking({ setPath, bookingPrefill, clearBookingPrefill, userEmail, isLoggedIn }: BookingProps) {
  const [step, setStep] = useState(1);
  const [fleet, setFleet] = useState<Vehicle[]>(() => getFleet());
  const [chauffeurs, setChauffeurs] = useState<Chauffeur[]>(() => getChauffeurs());

  useEffect(() => {
    setFleet(getFleet());
    setChauffeurs(getChauffeurs());
  }, []);

  // --- STEP 1 STATE: Route parameters ---
  const [serviceType, setServiceType] = useState("airport-transfer");
  const [pickupAddress, setPickupAddress] = useState("");
  const [dropoffAddress, setDropoffAddress] = useState("");
  const [hourlyHours, setHourlyHours] = useState(3);
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");

  // --- STEP 2 STATE: Fleet Vehicle ---
  const [selectedVehicleId, setSelectedVehicleId] = useState("s-class");

  // --- STEP 3 STATE: Cabin Amenities ---
  const [amenities, setAmenities] = useState<AmenitySelection>({
    bottledWater: "still",
    newspaper: "wsj",
    childSeat: false,
    meetingSign: false,
    wifiConnection: true,
  });
  const [passengerCount, setPassengerCount] = useState(1);
  const [luggageCount, setLuggageCount] = useState(1);

  // --- STEP 4 STATE: Contact Info ---
  const [name, setName] = useState("");
  const [email, setEmail] = useState(isLoggedIn ? userEmail : "");
  const [phone, setPhone] = useState("");

  // --- STEP 5 STATE: Mock Payment card ---
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [cardName, setCardName] = useState("");

  // --- FINAL SUCCESS STATE ---
  const [finishedBooking, setFinishedBooking] = useState<BookingType | null>(null);

  // --- VALIDATION ERROR STATE ---
  const [errorHeader, setErrorHeader] = useState<string | null>(null);

  // Pre-fill fields from home/services selections
  useEffect(() => {
    if (bookingPrefill) {
      if (bookingPrefill.serviceType) setServiceType(bookingPrefill.serviceType);
      if (bookingPrefill.pickupAddress) setPickupAddress(bookingPrefill.pickupAddress);
      if (bookingPrefill.dropoffAddress) setDropoffAddress(bookingPrefill.dropoffAddress);
      if (bookingPrefill.pickupDate) setPickupDate(bookingPrefill.pickupDate);
      if (bookingPrefill.vehicleId) setSelectedVehicleId(bookingPrefill.vehicleId);
      clearBookingPrefill();
    }
  }, [bookingPrefill]);

  // Adjust pre-filled email if login state shifts
  useEffect(() => {
    if (isLoggedIn) {
      setEmail(userEmail);
    }
  }, [isLoggedIn, userEmail]);

  // Calculations
  const activeVehicle = fleet.find((v) => v.id === selectedVehicleId) || fleet[0] || { hourlyRate: 150 };
  
  const calculateTotalCost = () => {
    let rate = activeVehicle.hourlyRate;
    let hours = serviceType === "hourly-hire" ? hourlyHours : 2; // Flat 2 hours quote equivalent for point transfers
    let base = rate * hours;
    
    // Amenity adjustments
    if (amenities.childSeat) base += 25;
    if (serviceType === "airport-transfer" && amenities.meetingSign) base += 15;
    return base;
  };

  const costTotal = calculateTotalCost();

  const handleNextStep = () => {
    setErrorHeader(null);
    if (step === 1) {
      if (!pickupAddress || !dropoffAddress || !pickupDate || !pickupTime) {
        setErrorHeader("Please specify all pickup starting addresses, droplet destinations, dates, and times.");
        return;
      }
    }
    if (step === 4) {
      if (!name || !email || !phone) {
        setErrorHeader("Passenger contact details (name, email, and mobile) are mandatory to trigger dispatch.");
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setErrorHeader(null);
    if (step > 1) setStep(step - 1);
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorHeader(null);
    if (!cardNumber || !cardExpiry || !cardCvc || !cardName) {
      setErrorHeader("Please specify full credit card authorization coordinate details.");
      return;
    }

    const uniqueId = `bk_${Math.random().toString(36).substr(2, 9)}`;
    const randomCode = `ST-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking: BookingType = {
      id: uniqueId,
      code: randomCode,
      serviceType,
      pickupAddress,
      dropoffAddress,
      hourlyHours: serviceType === "hourly-hire" ? hourlyHours : undefined,
      pickupDate,
      pickupTime,
      vehicleId: selectedVehicleId,
      passengerCount,
      luggageCount,
      amenities,
      name,
      email,
      phone,
      totalCost: costTotal,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    try {
      // Save elements inside LocalStorage
      const stored = localStorage.getItem("95star_bookings");
      let parsedList: BookingType[] = stored ? JSON.parse(stored) : [];
      parsedList.unshift(newBooking);
      localStorage.setItem("95star_bookings", JSON.stringify(parsedList));

      setFinishedBooking(newBooking);
      setStep(6);

      // Automated Chauffeur allocation mock effect!
      setTimeout(() => {
        const storedUpdate = localStorage.getItem("95star_bookings");
        if (storedUpdate) {
          let updatedList = JSON.parse(storedUpdate) as BookingType[];
          // Pick a random certified driver ID
          const randomChauffeur = chauffeurs[Math.floor(Math.random() * chauffeurs.length)] || { id: "ch-james" };
          
          updatedList = updatedList.map((item) => {
            if (item.id === uniqueId) {
              return { ...item, status: "chauffeur_assigned", chauffeurId: randomChauffeur.id };
            }
            return item;
          });
          localStorage.setItem("95star_bookings", JSON.stringify(updatedList));
          
          // Live state update on current render page
          setFinishedBooking((prev) => prev ? { ...prev, status: "chauffeur_assigned", chauffeurId: randomChauffeur.id } : null);
        }
      }, 7000);

    } catch (err) {
      console.error(err);
    }
  };

  // Printing utility
  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="booking-wizard-view" className="bg-stone-950 text-stone-105 font-sans pt-28 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Wizard Header Progress Bar Indicators - Only show if not on step 6 (Success screen) */}
        {step < 6 && (
          <div className="mb-10 text-center space-y-4">
            <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">Secure Reservation Engine</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white font-display">Book Your Escort</h2>
            
            {/* Step badges progress */}
            <div className="flex justify-center items-center gap-1 sm:gap-2 max-w-xl mx-auto pt-4 overflow-x-auto pb-2 font-mono text-[9px] sm:text-[10px] text-stone-500 uppercase">
              {[
                { s: 1, text: "Route" },
                { s: 2, text: "Fleet" },
                { s: 3, text: "Cabin" },
                { s: 4, text: "Contact" },
                { s: 5, text: "Dispatch Setup" },
              ].map((item) => (
                <div key={item.s} className="flex items-center gap-1 sm:gap-2 shrink-0">
                  <span className={`h-6 w-6 rounded-full flex items-center justify-center border font-bold ${
                    step >= item.s
                      ? "bg-amber-500 text-stone-950 border-amber-500"
                      : "bg-stone-900 border-stone-850"
                  }`}>
                    {item.s}
                  </span>
                  <span className={step === item.s ? "text-amber-500 font-bold" : "text-stone-500"}>{item.text}</span>
                  {item.s < 5 && <ChevronRight className="w-3.5 h-3.5 text-stone-800" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Outer Split Columns Layout */}
        {step < 6 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Main form content - Col 8 */}
            <div className="lg:col-span-8 bg-stone-900/40 border border-stone-900 p-6 sm:p-8 rounded-2xl shadow-xl">
              
              {errorHeader && (
                <div id="booking-validation-error" className="bg-rose-950/40 border border-rose-900/50 p-4 rounded-xl text-rose-300 text-xs flex items-center gap-3 mb-6 font-sans">
                  <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  <span>{errorHeader}</span>
                </div>
              )}

              {/* ================= STEP 1: ROUTE PARAMETERS ================= */}
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white border-b border-stone-850 pb-2">Step 1: Ride Routes</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1.5">Service Tier Type</label>
                      <select
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-850 p-3 rounded text-xs text-white focus:outline-none focus:border-amber-500 font-sans cursor-pointer"
                      >
                        <option value="airport-transfer">Airport Transfers</option>
                        <option value="city-to-city">City to City Rides</option>
                        <option value="hourly-hire font-bold">Hourly Hire On-Call</option>
                        <option value="chauffeur-service">Chauffeur Service</option>
                        <option value="limousine-service">Limousine Service</option>
                      </select>
                    </div>

                    {serviceType === "hourly-hire" && (
                      <div>
                        <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1.5">Hours Requested Block</label>
                        <input
                          type="number"
                          min={2}
                          max={24}
                          value={hourlyHours}
                          onChange={(e) => setHourlyHours(parseInt(e.target.value))}
                          className="w-full bg-stone-950 border border-stone-850 p-3 rounded text-xs text-white focus:outline-none focus:border-amber-500 font-sans"
                        />
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1.5">Pickup Starting Address</label>
                      <input
                        type="text"
                        required
                        value={pickupAddress}
                        onChange={(e) => setPickupAddress(e.target.value)}
                        placeholder="e.g. LAX Terminal 4 Arrivals or Hotel Beverly"
                        className="w-full bg-stone-950 border border-stone-850 p-3 rounded text-xs text-white placeholder-stone-700 focus:outline-none focus:border-amber-500 font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1.5">Dropoff Endpoint Address</label>
                      <input
                        type="text"
                        required
                        value={dropoffAddress}
                        onChange={(e) => setDropoffAddress(e.target.value)}
                        placeholder="e.g. 150 Rodeo Dr, Beverly Hills"
                        className="w-full bg-stone-950 border border-stone-850 p-3 rounded text-xs text-white placeholder-stone-700 focus:outline-none focus:border-amber-500 font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1.5">Date of Transfer</label>
                      <input
                        type="date"
                        required
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-850 p-3 rounded text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1.5">Pickup Exact Time</label>
                      <input
                        type="time"
                        required
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-850 p-3 rounded text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ================= STEP 2: FLEET SELECTION ================= */}
              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white border-b border-stone-850 pb-2">Step 2: Fleet Category</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {fleet.map((v) => (
                      <div
                        key={v.id}
                        onClick={() => setSelectedVehicleId(v.id)}
                        className={`border rounded-xl p-4 cursor-pointer transition-all ${
                          selectedVehicleId === v.id
                            ? "bg-stone-900 border-amber-500 shadow-lg"
                            : "bg-stone-950/40 border-stone-850 hover:border-stone-800"
                        }`}
                      >
                        <img
                          src={v.image}
                          alt={v.name}
                          className="w-full h-36 object-cover rounded-md mb-3 grayscale opacity-80"
                        />
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="text-sm font-bold text-white font-sans">{v.name}</h4>
                          <span className="text-xs font-mono text-amber-500 font-bold">${v.hourlyRate}/Hr</span>
                        </div>
                        <p className="text-[10px] text-stone-500 mb-3 lines-clamp-1">{v.type} &bull; Comfort spec</p>
                        
                        <div className="flex justify-between text-[10px] font-mono text-stone-400 border-t border-stone-900 pt-2">
                          <span>Max pass: {v.passengers}</span>
                          <span>Bags: {v.luggage}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ================= STEP 3: CABIN CUSTOMIZATION ================= */}
              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white border-b border-stone-850 pb-2">Step 3: Cabin Amenities</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1.5">Bottled Water Class</label>
                      <select
                        value={amenities.bottledWater}
                        onChange={(e) => setAmenities({ ...amenities, bottledWater: e.target.value as any })}
                        className="w-full bg-stone-950 border border-stone-850 p-2.5 rounded text-xs text-white"
                      >
                        <option value="still">Fiji Mineral - Still</option>
                        <option value="sparkling">Badoit - Sparkling</option>
                        <option value="none">None required</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1.5">On-board Newspaper</label>
                      <select
                        value={amenities.newspaper}
                        onChange={(e) => setAmenities({ ...amenities, newspaper: e.target.value as any })}
                        className="w-full bg-stone-950 border border-stone-850 p-2.5 rounded text-xs text-white"
                      >
                        <option value="wsj">The Wall Street Journal</option>
                        <option value="nytimes">The New York Times</option>
                        <option value="financial-times">The Financial Times</option>
                        <option value="none">None required</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3 font-sans text-xs">
                    <label className="block text-[10px] font-mono text-stone-400 uppercase">Interactive Equipment</label>
                    
                    <div className="flex items-center gap-3 bg-stone-950 p-3 rounded border border-stone-850 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={amenities.childSeat}
                        onChange={(e) => setAmenities({ ...amenities, childSeat: e.target.checked })}
                        className="accent-amber-500 h-4 w-4"
                      />
                      <div>
                        <span className="font-bold text-white block">Equip Rear Baby Safety Toddler Anchor (+$25 quote adjust)</span>
                        <span className="text-[10px] text-stone-500 font-light block">We conform with international road transport safety regulations.</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 bg-stone-950 p-3 rounded border border-stone-850 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={amenities.meetingSign}
                        onChange={(e) => setAmenities({ ...amenities, meetingSign: e.target.checked })}
                        className="accent-amber-500 h-4 w-4"
                      />
                      <div>
                        <span className="font-bold text-white block">Meet & Greet arrival placard sign (+$15 quote adjust)</span>
                        <span className="text-[10px] text-stone-500 font-light block">Chauffeur will await arrivals gate holding an elite brass executive company card.</span>
                      </div>
                    </div>
                  </div>

                  {/* Passenger / Luggage counts selectors */}
                  <div className="grid grid-cols-2 gap-4 border-t border-stone-850 pt-4">
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Passenger Count</label>
                      <input
                        type="number"
                        min={1}
                        max={activeVehicle.passengers}
                        value={passengerCount}
                        onChange={(e) => setPassengerCount(parseInt(e.target.value))}
                        className="w-full bg-stone-950 border border-stone-850 p-2.5 text-xs text-white rounded font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Baggage pieces</label>
                      <input
                        type="number"
                        min={0}
                        max={activeVehicle.luggage}
                        value={luggageCount}
                        onChange={(e) => setLuggageCount(parseInt(e.target.value))}
                        className="w-full bg-stone-950 border border-stone-850 p-2.5 text-xs text-white rounded font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ================= STEP 4: PASSENGER COORDINATES ================= */}
              {step === 4 && (
                <div className="space-y-6">
                  <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white border-b border-stone-850 pb-2">Step 4: Contact Profile</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Legal Passenger Full Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Captain Hastings"
                        className="w-full bg-stone-950 border border-stone-850 text-stone-105 text-xs px-3 py-2.5 rounded focus:outline-none focus:border-amber-500 font-sans"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Direct Contact Email</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. hastings@detectives.org"
                          className="w-full bg-stone-950 border border-stone-850 text-stone-105 text-xs px-3 py-2.5 rounded focus:outline-none focus:border-amber-500 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Cell Mobile Number</label>
                        <input
                          type="text"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +1 (555) 124-5829"
                          className="w-full bg-stone-950 border border-stone-850 text-stone-105 text-xs px-3 py-2.5 rounded focus:outline-none focus:border-amber-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= STEP 5: SECURE PAYMENT BILLING ================= */}
              {step === 5 && (
                <div className="space-y-6">
                  <div className="border-b border-stone-850 pb-2 flex justify-between items-center">
                    <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white">Step 5: Dispatch Card Billing</h3>
                    <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded uppercase">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      SSL encrypted
                    </span>
                  </div>

                  <form onSubmit={handleBookSubmit} className="space-y-4">
                    <div className="bg-stone-950 p-4 border border-stone-850 rounded-lg flex items-center justify-between font-mono text-xs">
                      <span className="text-stone-400">Secure Dispatch Authorisation:</span>
                      <strong className="text-amber-500">${costTotal} USD Total</strong>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        required
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="e.g. CAPTAIN HASTINGS"
                        className="w-full bg-stone-950 border border-stone-850 text-stone-105 text-xs px-3 py-2.5 rounded focus:outline-none focus:border-amber-500 font-sans uppercase"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Debit / Credit Card Number</label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4111 2222 3333 4444"
                          className="w-full bg-stone-950 border border-stone-850 text-stone-110 text-xs px-3 py-2.5 pl-10 rounded focus:outline-none focus:border-amber-500 font-mono"
                        />
                        <CreditCard className="w-4 h-4 text-stone-605 absolute left-3 top-3.5" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Expiry</label>
                        <input
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full bg-stone-950 border border-stone-850 text-stone-110 text-xs px-3 py-2.5 rounded focus:outline-none focus:border-amber-500 font-mono text-center"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Security CVC</label>
                        <input
                          type="password"
                          required
                          maxLength={4}
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          placeholder="&bull;&bull;&bull;"
                          className="w-full bg-stone-950 border border-stone-850 text-stone-110 text-xs px-3 py-2.5 rounded focus:outline-none focus:border-amber-500 font-mono text-center"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold uppercase text-xs tracking-widest py-4 rounded transition-all mt-4 font-mono shadow-xl shadow-amber-500/10"
                    >
                      Authorize secure dispatch Booking
                    </button>
                  </form>
                </div>
              )}

              {/* Sequential buttons navigation rows */}
              {step < 5 && (
                <div className="mt-8 pt-6 border-t border-stone-850 flex items-center justify-between">
                  <button
                    disabled={step === 1}
                    onClick={handlePrevStep}
                    className={`font-mono text-xs uppercase tracking-wider py-2.5 px-4 rounded border transition-colors ${
                      step === 1
                        ? "text-stone-700 bg-stone-950/20 border-stone-900 cursor-not-allowed"
                        : "text-stone-300 bg-stone-950 border-stone-850 hover:bg-stone-900 hover:text-white"
                    }`}
                  >
                    Back Stage
                  </button>
                  
                  <button
                    onClick={handleNextStep}
                    className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold font-sans uppercase text-xs tracking-widest px-6 py-2.5 rounded transition-all flex items-center gap-2"
                  >
                    Next Step
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

            </div>

            {/* Right Summary sidebar column - Col 4 */}
            <div className="lg:col-span-4 bg-stone-900 border border-stone-850 p-6 rounded-xl space-y-6">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400 border-b border-stone-800 pb-2">Trip Estimate Summary</h3>
              
              <ul className="space-y-4 font-sans text-xs">
                {/* Vehicle summary */}
                <li className="flex items-center gap-3 bg-stone-950/40 p-3 rounded border border-stone-850">
                  <div className="h-10 w-16 bg-stone-950 overflow-hidden rounded border border-stone-900 shrink-0">
                    <img src={activeVehicle.image} alt={activeVehicle.name} className="h-full w-full object-cover grayscale" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-amber-500 uppercase block">Selected Prestige Vehicle</span>
                    <strong className="text-white text-xs block">{activeVehicle.name}</strong>
                  </div>
                </li>

                {/* Pickup summary parameters */}
                <li className="space-y-1">
                  <span className="text-[10px] font-mono text-stone-500 uppercase block">Route Parameters</span>
                  <div className="space-y-1 text-stone-300 font-light pl-1 leading-normal">
                    {pickupAddress && <p>&bull; Pickup: <strong className="text-stone-102 font-mono">{pickupAddress}</strong></p>}
                    {dropoffAddress && <p>&bull; Dropoff: <strong className="text-stone-102 font-mono">{dropoffAddress}</strong></p>}
                    {pickupDate && <p>&bull; Scheduled: <strong className="text-stone-102 font-mono">{pickupDate} @ {pickupTime}</strong></p>}
                  </div>
                </li>

                {/* Cost summary breakdown */}
                <li className="border-t border-stone-800 pt-4 space-y-2">
                  <div className="flex justify-between items-center text-stone-450 text-[11px] font-mono">
                    <span>Base rate comfort (${activeVehicle.hourlyRate} x {serviceType === "hourly-hire" ? hourlyHours : 2}Hrs)</span>
                    <span className="text-white">${activeVehicle.hourlyRate * (serviceType === "hourly-hire" ? hourlyHours : 2)}</span>
                  </div>
                  {amenities.childSeat && (
                    <div className="flex justify-between items-center text-stone-450 text-[11px] font-mono">
                      <span>Equipped Toddler Anchor Seat</span>
                      <span className="text-white">+$25</span>
                    </div>
                  )}
                  {serviceType === "airport-transfer" && amenities.meetingSign && (
                    <div className="flex justify-between items-center text-stone-450 text-[11px] font-mono">
                      <span>Meet & Greet arrival placard</span>
                      <span className="text-white">+$15</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center border-t border-dashed border-stone-800 pt-3 text-white font-mono font-bold leading-none text-sm">
                    <span className="text-amber-500">Receipt total</span>
                    <span className="text-amber-500">${costTotal} USD</span>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        ) : (
          /* ================= SUCCESS SCREEN STEP 6: RECEIPT SUMMARY ================= */
          <div className="max-w-2xl mx-auto bg-stone-900 border border-stone-850 rounded-2xl overflow-hidden shadow-2xl relative">
            
            {/* Success ribbon top */}
            <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-6 text-center text-stone-950 font-sans space-y-1 relative">
              <CheckCircle className="w-10 h-10 mx-auto text-stone-950 animate-bounce mb-1" />
              <h3 className="text-xl font-extrabold uppercase tracking-wide font-display">Authorisation Approved</h3>
              <p className="text-stone-50 font-mono text-xs uppercase tracking-wider">RESERVATION ID CODE: {finishedBooking?.code}</p>
            </div>

            {/* receipt parameters bodies */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                  <span className="text-xs font-mono text-stone-500 uppercase">Operational Status</span>
                  
                  {finishedBooking?.status === "confirmed" ? (
                    <span className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-550/20 text-amber-500 font-mono text-[10px] uppercase px-3 py-1 rounded">
                      <Clock className="w-3.5 h-3.5 animate-spin" /> Fetching Dispatcher Chauffeur...
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 bg-indigo-505/15 border border-indigo-500/30 text-indigo-400 font-mono text-[10px] uppercase px-3 py-1 rounded">
                      <ShieldCheck className="w-3.5 h-3.5" /> Chauffeur Elite Allocated
                    </span>
                  )}
                </div>

                {/* Dispatch live message box */}
                {finishedBooking?.status === "confirmed" ? (
                  <div className="bg-amber-500/5 border border-amber-500/10 p-4 rounded text-center text-xs text-stone-400 leading-relaxed font-sans">
                    Please stand by. Our regional dispatch board is conducting our 95-point pre-clearance vehicle tests and assigning a certified chauffeur close to your route. Status will update live below.
                  </div>
                ) : (
                  <div className="bg-indigo-500/5 border border-indigo-500/20 p-4 rounded flex items-center gap-4 text-xs text-stone-300 font-sans">
                    <CheckCircle className="w-5 h-5 text-indigo-400 shrink-0" />
                    <div>
                      <strong>Chauffeur Sterling Allocated!</strong> Driver James Sterling (Rating 5.0, 1840 trips) is completing pre-route checks. Vehicle luxury S-Class is dispatched.
                    </div>
                  </div>
                )}
              </div>

              {/* Trip spec receipts breakdown sheets */}
              <div className="bg-stone-950 p-5 rounded-xl border border-stone-850/60 font-sans space-y-4 text-xs">
                <h4 className="text-[10px] font-mono text-stone-500 uppercase border-b border-stone-900 pb-2">Itinerary Receipt Details</h4>
                
                <div className="grid grid-cols-2 gap-y-3 leading-relaxed">
                  <div>
                    <span className="text-stone-500 text-[10px] block uppercase font-mono">Passenger Contact Profile</span>
                    <strong className="text-white text-xs block">{finishedBooking?.name}</strong>
                    <span className="text-stone-400 text-[11px] block">{finishedBooking?.email} &bull; {finishedBooking?.phone}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 text-[10px] block uppercase font-mono">Service Selection Mode</span>
                    <strong className="text-white text-xs block uppercase">{finishedBooking?.serviceType.replace("-", " ")}</strong>
                    <span className="text-amber-500 font-mono text-[11px] block">Receipt total: ${finishedBooking?.totalCost} USD Paid</span>
                  </div>
                </div>

                <div className="border-t border-stone-900 pt-4 grid grid-cols-1 gap-2 leading-relaxed">
                  <div>
                    <span className="text-stone-500 text-[9px] block uppercase font-mono">Pickup Starting target</span>
                    <strong className="text-white block font-light">{finishedBooking?.pickupAddress}</strong>
                  </div>
                  <div>
                    <span className="text-stone-500 text-[9px] block uppercase font-mono">Dropoff Ending target</span>
                    <strong className="text-white block font-light">{finishedBooking?.dropoffAddress}</strong>
                  </div>
                </div>

                <div className="border-t border-stone-900 pt-3 flex justify-between text-[11px] font-mono text-stone-400">
                  <span>Authorized: <strong className="text-white">{finishedBooking?.pickupDate} @ {finishedBooking?.pickupTime}</strong></span>
                  <span>Baggage count: <strong className="text-white">{finishedBooking?.luggageCount} bags</strong></span>
                </div>
              </div>

              {/* Map tracking placeholder mock block */}
              <div className="h-44 w-full bg-stone-950 border border-stone-850 rounded-xl flex items-center justify-center relative overflow-hidden text-center p-4">
                <Map className="w-8 h-8 text-amber-500 mb-1 animate-pulse" />
                <div className="absolute bottom-3 text-center">
                  <span className="font-mono text-[10px] text-stone-500 block">SIMULATED SATELLITE DISPATCH MAP</span>
                  <span className="text-stone-300 text-[10px] font-sans">Chauffeur live coordinate stream mapped into your Client dashboard.</span>
                </div>
              </div>

              {/* Print CTA elements */}
              <div className="flex gap-4 pt-4 border-t border-stone-850/60">
                <button
                  onClick={handlePrint}
                  className="w-full bg-stone-950 border border-stone-800 hover:bg-stone-900 text-stone-300 py-3 rounded-lg text-xs font-mono uppercase flex items-center justify-center gap-2"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Receipt Page
                </button>
                <button
                  onClick={() => { setPath("home"); }}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 py-3 rounded-lg text-xs font-sans uppercase font-bold text-center"
                >
                  Return to Home
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
