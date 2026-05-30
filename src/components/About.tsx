import React from "react";
import { Award, Compass, EyeOff, ShieldCheck, Heart } from "lucide-react";

export default function About() {
  const coreValues = [
    {
      icon: ShieldCheck,
      title: "Pristine Safety",
      description: "Our fleet maintains rigorous state commercial inspection stamps. Chauffeurs undergo extensive defensive physical driving training courses annually."
    },
    {
      icon: EyeOff,
      title: "Absolute Discretion",
      description: "A perfect black-box experience. Chauffeurs are bound by non-disclosure agreements. We guarantee complete digital privacy for passenger logs."
    },
    {
      icon: Compass,
      title: "Immaculate Punctuality",
      description: "Using flight data integrations and traffic diagnostics, our drivers are guaranteed on-site exactly 15 minutes before the requested pick-up time."
    },
    {
      icon: Heart,
      title: "Sovereign Hospitality",
      description: "From selected imported water brands, children safety setups, to daily financial diaries, rear cabin experiences are built strictly around you."
    }
  ];

  return (
    <div id="about-view" className="bg-stone-950 text-stone-105 font-sans pt-28 pb-16">
      {/* Page Header banner */}
      <section className="relative py-12 md:py-20 border-b border-stone-900 bg-stone-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-amber-500 font-mono text-xs uppercase tracking-widest block mb-1">Company Heritage</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold uppercase text-white font-display">About 95 Star</h1>
          <div className="h-0.5 w-16 bg-amber-500 my-4" />
          <p className="max-w-xl text-stone-400 text-sm md:text-base leading-relaxed">
            The global gold standard in elite luxury transportation logistics. Reliably crafting premium regional transfers with deep discretion since our inception.
          </p>
        </div>
      </section>

      {/* Main Philosophy Story */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-[10px] uppercase px-3 py-1 rounded">
              <Award className="w-4 h-4 text-amber-500" />
              Sovereign Ground Transportation
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white font-display">
              Our Vision: Absolute Ground Perfection
            </h2>

            <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
              <p>
                Founded on the single principle that premium ground transit shouldn't just be an empty ride—it must represent a peaceful, private enclave that matches your executive caliber.
              </p>
              <p>
                The name <strong>95 Star</strong> stems from our rigorous internal validation audits. Over 95 separate checks—representing wheel alignment mechanics, fluid levels of pure mechanics, pristine deep cleaning of cabin leather linings, and chauffeur protocol compliance—are passed before any of our vehicles is cleared to approach a customer airport gate or residential entrance.
              </p>
              <p>
                We do not strive to be the largest fleet operator. We strive to remain the absolute finest, connecting VVIP executives, state leaders, celebrity profiles, and wedding moments with quiet excellence.
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-stone-900 shadow-2xl h-80 sm:h-96">
            <img
              src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800&auto=format&fit=crop"
              alt="Elite chauffeur opening s class door"
              className="w-full h-full object-cover filter brightness-90 saturate-50 hover:saturate-100 duration-500 hover:scale-103 transition-all"
            />
            {/* Ambient gold blur */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent z-10" />
            <div className="absolute bottom-6 left-6 z-25">
              <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block font-bold mb-1">Meticulously Maintained</span>
              <span className="text-stone-200 text-sm font-sans font-light block">Every ride undergoes our 95-point luxury checklist.</span>
            </div>
          </div>

        </div>
      </section>

      {/* Core Values Section Grid */}
      <section className="bg-stone-900/20 border-t border-stone-900 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-amber-500 font-mono text-xs uppercase tracking-widest block font-semibold">Operational Pillars</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white font-display">Our Core Values</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div key={idx} className="bg-stone-900/30 border border-stone-900 hover:border-stone-850 p-6 rounded-xl space-y-4 shadow-xl transition-all duration-150">
                  <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-white font-mono">{value.title}</h3>
                  <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-sans font-light">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
