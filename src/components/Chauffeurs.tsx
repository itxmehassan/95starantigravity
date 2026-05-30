import React, { useState, useEffect } from "react";
import { getChauffeurs } from "../lib/dataService";
import { Chauffeur } from "../types";
import { Star, ShieldAlert, Award, FileCheck, Check, Smile, Send } from "lucide-react";

export default function Chauffeurs() {
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantExperience, setApplicantExperience] = useState("");
  const [hasApplied, setHasApplied] = useState(false);
  const [chauffeurs, setChauffeurs] = useState<Chauffeur[]>([]);

  useEffect(() => {
    setChauffeurs(getChauffeurs());
  }, []);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasApplied(true);
  };

  return (
    <div id="chauffeurs-view" className="bg-stone-950 text-stone-100 font-sans pt-28 pb-16">
      {/* Page Header banner */}
      <section className="relative py-12 md:py-20 border-b border-stone-900 bg-stone-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-amber-500 font-mono text-xs uppercase tracking-widest block mb-2">Our Human Standard</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold uppercase text-white font-display">Professional Chauffeurs</h1>
          <div className="h-0.5 w-16 bg-amber-500 my-4" />
          <p className="max-w-xl text-stone-400 text-sm md:text-base leading-relaxed">
            Rigorous vetting protocols ensure our chauffeurs represent the absolute peak of professionalism, absolute discretion, and defensive routing.
          </p>
        </div>
      </section>

      {/* Main Chauffeurs Profiles List */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {chauffeurs.map((chauffeur) => (
            <div
              key={chauffeur.id}
              className="bg-stone-900/40 border border-stone-900 rounded-xl overflow-hidden shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="h-72 relative">
                  <img
                    src={chauffeur.image}
                    alt={chauffeur.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 duration-300 transition-all"
                  />
                  {/* Absolute Badge */}
                  <div className="absolute top-4 right-4 bg-stone-950/95 font-mono text-xs text-amber-500 border border-amber-500/20 px-2.5 py-1 rounded">
                    Chauffeur Elite
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold uppercase text-white tracking-wide font-display">
                        {chauffeur.name}
                      </h3>
                      <span className="text-stone-500 text-xs font-mono">ID: {chauffeur.id.toUpperCase()}</span>
                    </div>
                    
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1 font-mono text-xs text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        {chauffeur.rating}
                      </div>
                      <span className="text-[10px] font-mono text-stone-500 uppercase">{chauffeur.trips} Trips Completed</span>
                    </div>
                  </div>

                  <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-sans font-light">
                    {chauffeur.bio}
                  </p>

                  {/* Specialties checklist */}
                  <div className="space-y-2 pt-3 border-t border-stone-850">
                    <h4 className="text-[10px] font-mono text-amber-500/80 uppercase tracking-widest font-bold">Driver Domain specialties</h4>
                    <div className="flex flex-col gap-1">
                      {chauffeur.specialties.map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-2 text-stone-400 text-xs">
                          <Check className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Badge Bottom Footer */}
              <div className="px-6 py-4 border-t border-stone-850/50 bg-stone-950/20 text-stone-500 text-[10px] font-mono flex items-center gap-1.5 uppercase tracking-wider">
                <FileCheck className="w-4 h-4 text-emerald-500" />
                <span>Background Cleared & certified</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recruitment / Become a driver form */}
      <section className="bg-stone-900 border-t border-b border-stone-850 py-16 md:py-20 mt-12">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1 text-amber-500 font-mono text-xs uppercase">
              <Award className="w-4 h-4" />
              Recruitment Office
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white font-display">
              Join the 95 Star Ranks
            </h2>
            <p className="text-stone-400 text-sm leading-relaxed font-sans">
              Are you an experienced precision host driver, dedicated to extreme punctuality and impeccable customer service? We offer premium rates, flexible blocks, and direct access to high-profile executive accounts. Apply today to connect with our logistics operations panel.
            </p>
            
            <div className="flex gap-4 pt-2 font-mono text-xs text-stone-500 uppercase">
              <span className="flex items-center gap-1"><Check className="w-4 h-4 text-amber-500" /> Premium Rates</span>
              <span className="flex items-center gap-1"><Check className="w-4 h-4 text-amber-500" /> Executive Clients</span>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="bg-stone-950 p-6 rounded-xl border border-stone-850 shadow-xl">
              {hasApplied ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
                    <Smile className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white uppercase font-display">Application Received</h3>
                  <p className="text-stone-400 text-xs font-sans max-w-sm mx-auto leading-relaxed">
                    Thank you, {applicantName}. Our safety and operations officer will inspect your credentials and contact you within 48 business hours at <strong>{applicantEmail}</strong>.
                  </p>
                  <button
                    onClick={() => setHasApplied(false)}
                    className="text-amber-500 hover:text-amber-400 text-xs font-mono uppercase underline block mx-auto pt-2"
                  >
                    Submit another application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-stone-500 mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="e.g. Liam Henderson"
                      className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 placeholder-stone-700 text-xs px-3 py-2.5 rounded focus:outline-none font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-stone-500 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="e.g. liam@chauffeur.com"
                      className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 placeholder-stone-700 text-xs px-3 py-2.5 rounded focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-stone-500 mb-1">Chauffeur Experience</label>
                    <textarea
                      required
                      rows={3}
                      value={applicantExperience}
                      onChange={(e) => setApplicantExperience(e.target.value)}
                      placeholder="e.g. 5+ years driving Class S sedans, military tactical escape driving certificates, CDL licensed."
                      className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-105 placeholder-stone-700 text-xs px-3 py-2.5 rounded focus:outline-none font-sans resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold uppercase text-[10px] tracking-widest py-3 rounded transition-colors flex items-center justify-center gap-2 font-mono"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Submit Driver File
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
