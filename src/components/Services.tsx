import React, { useState } from "react";
import { SERVICES_LIST } from "../data";
import { Plane, Navigation, Clock, UserCheck, Sparkles, Check, ArrowRight } from "lucide-react";

interface ServicesProps {
  setPath: (path: string) => void;
  setBookingPrefill?: (prefill: any) => void;
}

export default function Services({ setPath, setBookingPrefill }: ServicesProps) {
  const [activeServiceId, setActiveServiceId] = useState("airport-transfer");

  const activeService = SERVICES_LIST.find((s) => s.id === activeServiceId) || SERVICES_LIST[0];

  const iconMap: Record<string, any> = {
    Plane: Plane,
    Navigation: Navigation,
    Clock: Clock,
    UserCheck: UserCheck,
    Sparkles: Sparkles,
  };

  const handleBookService = (serviceId: string) => {
    if (setBookingPrefill) {
      setBookingPrefill({ serviceType: serviceId });
    }
    setPath("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="services-view" className="bg-stone-950 text-stone-100 font-sans pt-28 pb-16">
      {/* Page Header banner */}
      <section className="relative py-12 md:py-20 border-b border-stone-900 bg-stone-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-amber-500 font-mono text-xs uppercase tracking-widest block mb-2">Exclusive Offerings</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold uppercase text-white font-display">Premium Services</h1>
          <div className="h-0.5 w-16 bg-amber-500 my-4" />
          <p className="max-w-xl text-stone-400 text-sm md:text-base leading-relaxed">
            Experience premium, stress-free transfers tailored perfectly to your custom timezone itineraries and personal comforts.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Navigation Sidebar */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-4 px-2">Service Catalog</h3>
            {SERVICES_LIST.map((service) => {
              const IconComponent = iconMap[service.icon];
              const isActive = service.id === activeServiceId;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl text-left border uppercase tracking-wider font-mono text-xs transition-all ${
                    isActive
                      ? "bg-amber-500 text-stone-950 border-amber-500 font-bold shadow-lg shadow-amber-500/10"
                      : "bg-stone-900/40 hover:bg-stone-900 text-stone-300 border-stone-900 hover:border-stone-800"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComponent className="w-4 h-4" />
                    <span>{service.name}</span>
                  </div>
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isActive ? "translate-x-0 text-stone-950" : "-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 text-amber-500"}`} />
                </button>
              );
            })}
          </div>

          {/* Right Service Detailed Profile */}
          <div className="lg:col-span-8">
            <div className="bg-stone-900/40 border border-stone-900 p-8 rounded-2xl shadow-xl space-y-6">
              
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 border-b border-stone-850 pb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-[10px] uppercase px-2.5 py-0.5 rounded-full mb-3 mb-1">
                    Verified Tier 1 Service
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white font-display">
                    {activeService.name}
                  </h2>
                </div>

                <button
                  onClick={() => handleBookService(activeService.id)}
                  className="bg-amber-500 hover:bg-amber-400 active:bg-amber-600 duration-150 transition-all text-stone-950 font-bold uppercase tracking-widest text-xs px-6 py-3 rounded-lg text-center font-sans shrink-0 hover:shadow-lg hover:shadow-amber-500/10"
                >
                  Book Service
                </button>
              </div>

              {/* In-Depth Description */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-stone-400">Overview</h4>
                <p className="text-stone-300 text-sm md:text-base leading-relaxed font-sans font-light">
                  {activeService.details}
                </p>
              </div>

              {/* Core Deliverable Items */}
              <div className="space-y-4 pt-4 border-t border-stone-850">
                <h4 className="text-xs font-mono uppercase tracking-wider text-stone-400 mb-3 block">Service Guarantees</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeService.features.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 bg-stone-950 p-4 rounded-lg border border-stone-900 hover:border-stone-800 transition-colors"
                    >
                      <div className="h-5 w-5 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500 shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-stone-300 font-sans text-xs sm:text-sm leading-tight">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
