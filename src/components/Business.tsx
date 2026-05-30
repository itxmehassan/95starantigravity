import React, { useState } from "react";
import { Building, ShieldCheck, Briefcase, Award, CheckCircle2, UserPlus, HeartHandshake } from "lucide-react";

export default function Business() {
  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [fleetTypeNeeded, setFleetTypeNeeded] = useState("all-fleet");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const businessBenefits = [
    {
      title: "Monthly Consolidated Invoicing",
      description: "Simplified, paperless corporate expenses. We provide a single dashboard tracking your organization's entire mileage footprint with itemized tax breakdowns."
    },
    {
      title: "Priority Fleet Booking",
      description: "Enjoy guaranteed vehicle allocations, even during peak conference periods, major economic forums, or regional holidays."
    },
    {
      title: "Full API & Agent Portals",
      description: "Dedicated interfaces for corporate travel desk coordinators and assistant teams. Effortlessly manage booking matrices for up to 50 executives simultaneously."
    },
    {
      title: "Dedicated Account Concierge",
      description: "A human dispatcher assigned exclusively to your business profile, coordinating with pilots, arrival desks, and chauffeurs 24/7/365."
    }
  ];

  return (
    <div id="business-view" className="bg-stone-950 text-stone-100 font-sans pt-28 pb-16">
      {/* Page Header banner */}
      <section className="relative py-12 md:py-20 border-b border-stone-900 bg-stone-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-amber-500 font-mono text-xs uppercase tracking-widest block mb-1">Corporate Client Accounts</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold uppercase text-white font-display">Business Travel</h1>
          <div className="h-0.5 w-16 bg-amber-500 my-4" />
          <p className="max-w-xl text-stone-400 text-sm md:text-base leading-relaxed">
            Sleek travel management portals and bespoke fleet solutions built for multinational corporations, global agencies, and luxury brands.
          </p>
        </div>
      </section>

      {/* Main Corporate Overview Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase px-3 py-1 rounded">
              <Building className="w-4 h-4" />
              Executive Operations
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white font-display">
              Elevate Your Corporate Footprint
            </h2>

            <p className="text-stone-300 text-sm leading-relaxed max-w-lg font-light">
              Impress VIP investors, coordinate Board members, and guarantee absolute safety for roadshows. 95 Star Chauffuer delivers an uncompromised white-glove transport apparatus acting as an extension of your company's prestige values.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-2 text-stone-400 text-xs">
                <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>NDA Bindings for High Discretion</span>
              </div>
              <div className="flex items-start gap-2 text-stone-400 text-xs">
                <Briefcase className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Central billing and custom receipts</span>
              </div>
              <div className="flex items-start gap-2 text-stone-400 text-xs">
                <Award className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Certified SLA Duty of Care standard</span>
              </div>
              <div className="flex items-start gap-2 text-stone-400 text-xs">
                <HeartHandshake className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Strategic Regional Partnerships</span>
              </div>
            </div>
          </div>

          {/* Core Corporate benefits box card */}
          <div className="bg-stone-900/30 border border-stone-900 rounded-2xl p-6 sm:p-8 space-y-6 self-start">
            <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider mb-4 border-b border-stone-850 pb-2">Corporate Account Advantages</h3>
            
            {businessBenefits.map((benefit, bIdx) => (
              <div key={bIdx} className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-500 font-sans">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <h4>{benefit.title}</h4>
                </div>
                <p className="text-xs text-stone-400 pl-6 leading-relaxed font-sans">{benefit.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Corporate Sign Up Form */}
      <section className="bg-stone-900 border-t border-b border-stone-850 py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center space-y-3 mb-10">
            <span className="text-amber-500 font-mono text-xs uppercase tracking-widest block font-bold">Inquire Now</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white font-display">Establish Corporate Account</h2>
            <p className="text-stone-400 text-xs sm:text-sm font-sans max-w-md mx-auto leading-relaxed">
              Fill in your organization details to schedule a phone consultation with our VP of Corporate Accounts.
            </p>
          </div>

          <div className="bg-stone-950 p-6 sm:p-8 rounded-xl border border-stone-850 shadow-xl">
            {submitted ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <UserPlus className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white uppercase font-display">Operational Consultation Scheduled</h3>
                <p className="text-stone-300 text-xs font-sans leading-relaxed max-w-md mx-auto">
                  A verification dispatch packet has been compiled. Our executive onboarding representative will call you directly at <strong>{email}</strong> to provision your secure dashboard credentials. Thank you for choosing 95 Star.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-amber-500 hover:text-amber-400 font-mono text-xs uppercase underline block mx-auto pt-2"
                >
                  Create another trial account
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Company Legal Entity</label>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Acme Tech Holdings Ltd"
                      className="w-full bg-stone-900 border border-stone-800 text-xs px-3 py-2.5 rounded text-stone-100 placeholder-stone-700 focus:outline-none focus:border-amber-500 font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Travel Desk Coordinator Name</label>
                    <input
                      type="text"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="e.g. Marcus Aurelius"
                      className="w-full bg-stone-900 border border-stone-800 text-xs px-3 py-2.5 rounded text-stone-100 placeholder-stone-700 focus:outline-none focus:border-amber-500 font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Corporate Contact Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. corporate-travel@acme.com"
                    className="w-full bg-stone-900 border border-stone-800 text-xs px-3 py-2.5 rounded text-stone-100 placeholder-stone-700 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Corporate Fleet Interest</label>
                  <select
                    value={fleetTypeNeeded}
                    onChange={(e) => setFleetTypeNeeded(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 text-xs px-3 py-2.5 rounded text-stone-200 focus:outline-none focus:border-amber-500 font-sans cursor-pointer"
                  >
                    <option value="all-fleet">All Fleet Access (S-Class, SUVs, Limo, Sprinter)</option>
                    <option value="only-exec">Exclusive S-Class Sedans (Board Executive focus)</option>
                    <option value="only-suvs">Executive SUVs & Jet Sprinter Vans (Corporate groups focus)</option>
                    <option value="luxury-vip">Prestige Stretch Vehicles (VIP Celebrations focus)</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold uppercase text-[10px] tracking-widest py-3.5 rounded transition-colors font-mono"
                  >
                    Request Executive Credentials
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
