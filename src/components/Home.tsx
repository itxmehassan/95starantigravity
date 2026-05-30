import React, { useState } from "react";
import { SERVICES_LIST } from "../data";
import { getFleet } from "../lib/dataService";
import { motion } from "motion/react";
import { Shield, Sparkles, Navigation, Calendar, Award, Star, ArrowRight, UserCheck, CheckCircle } from "lucide-react";

interface HomeProps {
  setPath: (path: string) => void;
  setBookingPrefill?: (prefill: any) => void;
}

export default function Home({ setPath, setBookingPrefill }: HomeProps) {
  const [serviceType, setServiceType] = useState("airport-transfer");
  const [pickupAddr, setPickupAddr] = useState("");
  const [dropoffAddr, setDropoffAddr] = useState("");
  const [pickupDate, setPickupDate] = useState("");

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (setBookingPrefill) {
      setBookingPrefill({
        serviceType,
        pickupAddress: pickupAddr,
        dropoffAddress: dropoffAddr,
        pickupDate,
      });
    }
    setPath("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectVehicleFromHome = (vehicleId: string) => {
    if (setBookingPrefill) {
      setBookingPrefill({ vehicleId });
    }
    setPath("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const coreServices = SERVICES_LIST.slice(0, 3); // Airport, City to City, Hourly Hire

  const testimonials = [
    {
      name: "Alexander Pierce",
      role: "CEO, TechVentures",
      quote: "95 Star Chauffeur is the only service I trust for my executive team. Their punctuality and the pristine condition of their vehicles are truly unmatched.",
      stars: 5,
    },
    {
      name: "Sophia Martinez",
      role: "Event Director",
      quote: "We use 95 Star for all our high-profile clients. They provide a level of discretion and luxury that sets the standard in the industry. Highly recommended.",
      stars: 5,
    },
    {
      name: "James Cavendish",
      role: "Frequent Traveler",
      quote: "From the effortless booking process to the smooth ride to the airport, the experience is flawless every time. The chauffeurs are always professional.",
      stars: 5,
    }
  ];

  return (
    <div id="home-view" className="bg-stone-950 text-stone-100 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen lg:h-screen flex items-center justify-center pt-32 pb-16 lg:py-0 overflow-hidden">
        {/* Animated Background Cover */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-stone-950/80 z-10" />
          <img
            src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1600&auto=format&fit=crop"
            alt="Luxury Car Interior"
            className="w-full h-full object-cover scale-105 filter brightness-75"
          />
        </div>

        {/* Hero Form Overlay */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Copylines */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded text-amber-400 font-mono text-xs uppercase tracking-widest">
              <Sparkles className="w-4.5 h-4.5" />
              Elite Ground Transportation
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-none font-display">
              The Ultimate <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">
                Chauffeur Experience
              </span>
            </h1>

            <p className="text-stone-300 text-lg sm:text-xl font-sans max-w-xl leading-relaxed">
              Experience uncompromised luxury, absolute discretion, and impeccable timing with our premium fleet of sedans and limousines.
            </p>

            {/* Quick trust badges */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-800/60 max-w-lg">
              <div className="flex flex-col">
                <span className="text-white font-mono text-xl font-bold">100%</span>
                <span className="text-xs text-stone-500 uppercase tracking-wider font-sans">On-Time Rate</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-mono text-xl font-bold">Late Model</span>
                <span className="text-xs text-stone-500 uppercase tracking-wider font-sans">Sclass & SUVs</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-mono text-xl font-bold">certified</span>
                <span className="text-xs text-stone-500 uppercase tracking-wider font-sans">Discreet Drivers</span>
              </div>
            </div>
          </div>

          {/* Booking Widget Form */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-stone-900/90 backdrop-blur-md p-6 sm:p-8 rounded-xl border border-stone-800 shadow-2xl relative"
            >
              <div className="absolute -top-3 left-6 bg-amber-500 text-stone-950 text-[10px] font-bold uppercase tracking-widest font-mono px-3 py-1 rounded">
                Instant Luxury Ride Quote
              </div>

              <form onSubmit={handleHeroSubmit} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Service Route Type
                  </label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 px-4 py-3 rounded text-sm text-stone-200 focus:outline-none focus:border-amber-500 font-sans"
                  >
                    <option value="airport-transfer">Airport Transfers</option>
                    <option value="city-to-city">City to City Rides</option>
                    <option value="hourly-hire">Hourly Hire On-call</option>
                    <option value="chauffeur-service">Chauffeur Service</option>
                    <option value="limousine-service">Limousine Service</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Pick-Up Location / Terminal
                  </label>
                  <input
                    type="text"
                    required
                    value={pickupAddr}
                    onChange={(e) => setPickupAddr(e.target.value)}
                    placeholder="Enter pickup address, airport or hotel"
                    className="w-full bg-stone-950 border border-stone-800 px-4 py-3 rounded text-sm text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-500 font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Drop-Off Location / Endpoint
                  </label>
                  <input
                    type="text"
                    required
                    value={dropoffAddr}
                    onChange={(e) => setDropoffAddr(e.target.value)}
                    placeholder="Enter dropoff location or terminal details"
                    className="w-full bg-stone-950 border border-stone-800 px-4 py-3 rounded text-sm text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-500 font-sans"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                      Service Date
                    </label>
                    <input
                      type="date"
                      required
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 px-4 py-3 rounded text-sm text-stone-200 focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold uppercase text-xs tracking-widest py-4 rounded transition-all flex items-center justify-center gap-2 mt-4"
                >
                  <Calendar className="w-4 h-4" />
                  Request Booking Options
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Value Pillars Section */}
      <section className="bg-stone-950 border-t border-stone-900 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-stone-900/30 border border-stone-900 rounded-lg">
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display uppercase tracking-wide text-white mb-2">Absolute Discretion</h3>
              <p className="text-sm text-stone-400 leading-relaxed font-sans">
                Non-disclosure agreements bind all personnel. Your privacy, flight records, and location data remain heavily safeguarded.
              </p>
            </div>

            <div className="p-6 bg-stone-900/30 border border-stone-900 rounded-lg">
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Navigation className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display uppercase tracking-wide text-white mb-2">Immaculate Timing</h3>
              <p className="text-sm text-stone-400 leading-relaxed font-sans">
                Our operations system monitors FAA queues and traffic density. Your chauffeur arrives on site exactly 15 minutes early.
              </p>
            </div>

            <div className="p-6 bg-stone-900/30 border border-stone-900 rounded-lg">
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display uppercase tracking-wide text-white mb-2">Prestige Fleet</h3>
              <p className="text-sm text-stone-400 leading-relaxed font-sans">
                Pristine luxury class vehicles, late models, detailed daily. Rear executive comfort styling packages exclusively.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Services Grid */}
      <section className="bg-stone-900/20 border-t border-b border-stone-900 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-500 text-xs font-mono uppercase tracking-widest block">Executive Solutions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-white font-display">Premium Services</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto" />
            <p className="text-stone-400 text-base leading-relaxed font-sans">
              Designed as comprehensive transfers matching the rigid calendars of global executive traveler teams, luxury families, and celebration moments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreServices.map((service, idx) => (
              <div
                key={service.id}
                className="bg-stone-905 border border-stone-850 p-8 rounded-xl shadow-lg hover:border-amber-500/30 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-2 text-amber-500 font-mono text-xs uppercase tracking-widest mb-4">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
                    Tier 1 Service
                  </div>
                  <h3 className="text-xl font-bold uppercase text-white font-display mb-3 group-hover:text-amber-400 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-stone-400 font-sans leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-8">
                    {service.features.slice(0, 3).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-stone-300 font-sans">
                        <CheckCircle className="w-3.5 h-3.5 text-amber-500" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    if (setBookingPrefill) {
                      setBookingPrefill({ serviceType: service.id });
                    }
                    setPath("booking");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="w-full bg-transparent border border-stone-800 group-hover:bg-amber-500 group-hover:border-amber-500 group-hover:text-stone-950 duration-200 uppercase font-mono text-xs tracking-wider py-3 rounded text-stone-300"
                >
                  Reserve Now
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => { setPath("services"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="text-sm font-mono text-amber-500 hover:text-amber-400 items-center justify-center inline-flex gap-2 group cursor-pointer"
            >
              Explore All Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 duration-150" />
            </button>
          </div>
        </div>
      </section>

      {/* Fleet Carousel / Cards Section */}
      <section className="bg-stone-950 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-4">
            <div className="space-y-4">
              <span className="text-amber-500 text-xs font-mono uppercase tracking-widest block">Elite Transportation Curators</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-white font-display">The 95 Star Fleet</h2>
              <div className="h-0.5 w-16 bg-amber-500" />
            </div>
            <div>
              <button
                onClick={() => { setPath("fleet"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-800 text-sm font-mono tracking-wider uppercase px-6 py-3 rounded transition-all duration-150"
              >
                View Full Fleet
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-sans">
            {getFleet().slice(0, 3).map((vehicle) => (
              <div key={vehicle.id} className="bg-stone-900 border border-stone-850 rounded-xl overflow-hidden shadow-2xl flex flex-col justify-between">
                <div>
                  <div className="h-56 relative overflow-hidden group">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 duration-300 transition-all"
                    />
                    <div className="absolute top-4 right-4 bg-stone-950/80 backdrop-blur-sm border border-amber-500/30 px-2.5 py-1 text-xs font-mono text-amber-500 rounded">
                      ${vehicle.hourlyRate}/Hr
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                        {vehicle.type}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-amber-400 font-mono">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        {vehicle.rating}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold uppercase text-white font-display mb-1.5">{vehicle.name}</h3>
                    <p className="text-stone-400 text-xs tracking-tight font-sans line-clamp-2 leading-relaxed mb-4">{vehicle.description}</p>

                    <div className="flex gap-4 border-t border-stone-800/60 pt-4 text-xs font-mono text-stone-400 justify-between items-center">
                      <span>Max Pass: <strong className="text-white">{vehicle.passengers}</strong></span>
                      <span className="text-stone-700">|</span>
                      <span>Max Bags: <strong className="text-white">{vehicle.luggage}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="p-6 border-t border-stone-800/40">
                  <button
                    onClick={() => selectVehicleFromHome(vehicle.id)}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold uppercase tracking-widest py-3 rounded text-xs transition-colors duration-150"
                  >
                    Select Vehicle
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Reviews Section */}
      <section className="bg-stone-900 border-t border-b border-stone-850 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-500 text-xs font-mono uppercase tracking-widest block font-bold">Client Portfolios</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-white font-display">Client Experiences</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto" />
            <p className="text-stone-400 text-base leading-relaxed font-sans mt-2">
              Discover why international executives, corporate operators, and VIP families choose 95 Star Chauffeur consistently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <div
                key={index}
                className="bg-stone-950/40 border border-stone-800 p-8 rounded-xl shadow-xl hover:border-stone-700 duration-200 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4 text-amber-500">
                    {[...Array(test.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-stone-300 text-sm leading-relaxed italic font-sans mb-6">
                    &ldquo;{test.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-stone-900 pt-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-stone-900 border border-amber-500/20 flex items-center justify-center font-mono font-bold text-amber-500">
                    {test.name.split(" ")[0][0]}
                    {test.name.split(" ")[1][0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold tracking-wide text-white font-sans">{test.name}</h4>
                    <span className="text-xs text-stone-500 font-sans block">{test.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom Reservation Wrapper */}
      <section className="relative py-20 lg:py-28 bg-stone-950 border-t border-stone-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop"
            alt="Stretch Limo Car Detail"
            className="w-full h-full object-cover scale-100 filter grayscale"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-2">
            <UserCheck className="w-8 h-8" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-white font-display">
            Ready to Experience Luxury?
          </h2>

          <p className="text-stone-400 text-base sm:text-lg max-w-xl mx-auto font-sans">
            Book your chauffeur today and enjoy a seamless, comfortable ride. Available 24 hours a day, 7 days a week.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => { setPath("booking"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-stone-950 font-extrabold uppercase font-sans py-4 px-8 tracking-widest rounded transition-colors shadow-lg shadow-amber-500/20"
            >
              Reserve Now
            </button>
            <button
              onClick={() => { setPath("contact"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="bg-stone-900 border border-stone-850 hover:bg-stone-800 text-stone-200 py-4 px-8 tracking-widest rounded uppercase font-mono text-xs transition-colors"
            >
              Consult Operator
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
