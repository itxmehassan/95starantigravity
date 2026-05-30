import React, { useState, useEffect } from "react";
import { getFleet } from "../lib/dataService";
import { Vehicle } from "../types";
import { Star, User, Briefcase, Settings, Sparkles, CheckCircle, HelpCircle } from "lucide-react";

interface FleetProps {
  setPath: (path: string) => void;
  setBookingPrefill?: (prefill: any) => void;
}

export default function Fleet({ setPath, setBookingPrefill }: FleetProps) {
  const [filter, setFilter] = useState("all");
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    setVehicles(getFleet());
  }, []);

  const filterMap: Record<string, string> = {
    all: "ALL VEHICLES",
    sedan: "Executive Sedan",
    suv: "Luxury SUV",
    limo: "Limousine",
  };

  const filteredVehicles = vehicles.filter((vehicle) => {
    if (filter === "all") return true;
    if (filter === "sedan") return vehicle.type.includes("Sedan");
    if (filter === "suv") return vehicle.type.includes("SUV") || vehicle.type.includes("Sprinter");
    if (filter === "limo") return vehicle.type.includes("Limousine");
    return true;
  });

  const handleSelectVehicle = (vehicleId: string) => {
    if (setBookingPrefill) {
      setBookingPrefill({ vehicleId });
    }
    setPath("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="fleet-view" className="bg-stone-950 text-stone-105 font-sans pt-28 pb-16">
      {/* Page Header banner */}
      <section className="relative py-12 md:py-20 border-b border-stone-900 bg-stone-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-amber-500 font-mono text-xs uppercase tracking-widest block mb-2">Our Curated Garage</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold uppercase text-white font-display">The 95 Star Fleet</h1>
          <div className="h-0.5 w-16 bg-amber-500 my-4" />
          <p className="max-w-xl text-stone-400 text-sm md:text-base leading-relaxed">
            Late-model elite luxury cars polished daily. Advanced rear cabin entertainment systems, acoustic sound insulation, and spacious luggage chambers.
          </p>
        </div>
      </section>

      {/* Filter and Content section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        {/* Filter categories tabs block */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-stone-900 pb-4">
          {Object.entries(filterMap).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-5 py-2.5 rounded-lg font-mono text-[10px] sm:text-xs uppercase tracking-wider border transition-all ${
                filter === key
                  ? "bg-amber-500 border-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-500/10"
                  : "bg-stone-900 border-stone-900 text-stone-400 hover:text-white hover:border-stone-800"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Fleet Grid */}
        <div className="space-y-16">
          {filteredVehicles.map((vehicle, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={vehicle.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-stone-900/40 border border-stone-900 p-6 sm:p-8 rounded-2xl ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Vehicle Showcase Image - Col 5 */}
                <div className={`col-span-1 lg:col-span-6 overflow-hidden rounded-xl border border-stone-800 shadow-2xl relative group ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-64 sm:h-80 lg:h-96 object-cover group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-stone-950/90 border border-amber-500/30 font-mono text-xs text-amber-500 px-3 py-1 rounded">
                    {vehicle.type}
                  </div>
                </div>

                {/* Vehicle specifications text profile - Col 7 */}
                <div className={`col-span-1 lg:col-span-6 space-y-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="flex justify-between items-center">
                    <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white font-display">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 text-xs font-mono text-amber-400 rounded">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      {vehicle.rating} rating
                    </div>
                  </div>

                  <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-sans font-light">
                    {vehicle.description}
                  </p>

                  {/* Icon details row */}
                  <div className="grid grid-cols-3 gap-4 border-t border-b border-stone-850/60 py-4 font-mono text-[10px] sm:text-xs text-stone-400">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>Capacity: <strong className="text-white">{vehicle.passengers} pax</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>Luggage: <strong className="text-white">{vehicle.luggage} bags</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Settings className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>Rate: <strong className="text-white">${vehicle.hourlyRate}/Hr</strong></span>
                    </div>
                  </div>

                  {/* Specs & Features side-by-side lists */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Specs columns */}
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-amber-500/90 font-bold mb-3">Mechanical Spec</h4>
                      <ul className="space-y-1.5">
                        {vehicle.specs.map((spec, sIdx) => (
                          <li key={sIdx} className="text-stone-400 text-xs flex items-center gap-2">
                            <span className="w-1 h-1 bg-amber-500 rounded-full" />
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Features columns */}
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-amber-500/90 font-bold mb-3">Rear Cabin Amenities</h4>
                      <ul className="space-y-1.5">
                        {vehicle.features.map((feat, fIdx) => (
                          <li key={fIdx} className="text-stone-300 text-xs flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="pt-4 flex items-center gap-4">
                    <button
                      onClick={() => handleSelectVehicle(vehicle.id)}
                      className="bg-amber-500 hover:bg-amber-400 active:bg-amber-600 font-sans font-bold uppercase text-stone-900 text-xs tracking-wider px-6 py-3.5 rounded-lg transition-colors shadow-lg shadow-amber-500/5"
                    >
                      Reserve This Car
                    </button>
                    <span className="text-stone-500 text-xs font-mono">Quotes subject to local tolls/fees.</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
