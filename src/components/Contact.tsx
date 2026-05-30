import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, HelpCircle, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const faqs = [
    {
      q: "How early do I need to book a ride?",
      a: "We recommend booking at least 12 hours in advance. For hourly jet-sprinters and heavy peak periods, 24 hours ensures absolute vehicle selection."
    },
    {
      q: "What is your airport wait-time policy?",
      a: "Every airport transfer includes up to 60 minutes of complimentary waiting time from the moment your flight registers its actual landing signal at the terminal."
    },
    {
      q: "Are the vehicles child-seat compliant?",
      a: "Absolutely. During our multi-stage booking process, you can toggle toddler or rear infant seating configurations. We equip standard safety anchors."
    },
    {
      q: "Can I make route changes mid-ride?",
      a: "Certainly. For hourly bookings, routes are completely adaptive. For flat-rate point-to-point transfers, our dispatch office will coordinate instantly with your chauffeur."
    }
  ];

  return (
    <div id="contact-view" className="bg-stone-950 text-stone-105 font-sans pt-28 pb-16">
      {/* Page Header banner */}
      <section className="relative py-12 md:py-20 border-b border-stone-900 bg-stone-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-amber-500 font-mono text-xs uppercase tracking-widest block mb-1">Operational Support</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold uppercase text-white font-display">Contact Us</h1>
          <div className="h-0.5 w-16 bg-amber-500 my-4" />
          <p className="max-w-xl text-stone-400 text-sm md:text-base leading-relaxed">
            Have a question or special request? Our support team is available 24/7 to assist you with your transportation needs.
          </p>
        </div>
      </section>

      {/* Main Grid Contact Coordinates */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Block - Coordinates Column 5 */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white border-b border-stone-900 pb-2">HQ Operations Desk</h3>
            
            <div className="space-y-6">
              
              <div className="flex gap-4 p-5 bg-stone-900/30 border border-stone-900 rounded-xl">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase text-white tracking-wide font-sans mb-1">Phone Dispatch Desk</h4>
                  <p className="text-sm text-stone-300 font-mono">+1 (555) 123-4567</p>
                  <p className="text-xs text-stone-500 leading-normal font-sans mt-0.5">Available 24/7/365 for reservations, route changes, or emergency flight tracking shifts.</p>
                </div>
              </div>

              <div className="flex gap-4 p-5 bg-stone-900/30 border border-stone-900 rounded-xl">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase text-white tracking-wide font-sans mb-1">Corporate Emails</h4>
                  <p className="text-sm text-stone-300 font-mono">contact@95star.com</p>
                  <p className="text-xs text-stone-500 leading-normal font-sans mt-0.5">Corporate business travel accounts, API key inquiries and recruitment queries.</p>
                </div>
              </div>

              <div className="flex gap-4 p-5 bg-stone-900/30 border border-stone-900 rounded-xl">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase text-white tracking-wide font-sans mb-1">HQ Address</h4>
                  <p className="text-sm text-stone-300">123 Luxury Ave, Beverly Hills, CA 90210</p>
                  <p className="text-xs text-stone-500 leading-normal font-sans mt-0.5">Standard business administration mail. Walk-ins subject to advance security pre-clearance.</p>
                </div>
              </div>

            </div>

            {/* Custom dark luxury maps simulation */}
            <div className="h-56 w-full rounded-2xl border border-stone-900 bg-stone-950 flex flex-col items-center justify-center text-center p-6 relative overflow-hidden">
              {/* Map abstract design */}
              <div className="absolute inset-x-0 inset-y-0 opacity-10 pointer-events-none">
                <div className="h-px w-full bg-amber-500 absolute top-12" />
                <div className="h-px w-full bg-amber-500 absolute top-28" />
                <div className="h-px w-full bg-amber-500 absolute bottom-12" />
                <div className="h-full w-px bg-amber-500 absolute left-24" />
                <div className="h-full w-px bg-amber-500 absolute left-2/3" />
                <div className="h-24 w-24 border-2 border-dashed border-amber-500 rounded-full absolute top-12 left-1/3" />
              </div>
              <MapPin className="w-8 h-8 text-amber-500 mb-2 animate-bounce relative z-10" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white relative z-10">Mapped: Beverly Hills, CA</h4>
              <p className="text-[10px] text-stone-500 font-mono mt-1 relative z-10">LAT: 34.0736&deg; N | LNG: 118.4004&deg; W</p>
            </div>
          </div>

          {/* Right Block - Messaging Form Column 7 */}
          <div className="lg:col-span-7">
            <div className="bg-stone-900/30 border border-stone-900 p-6 sm:p-8 rounded-2xl shadow-xl">
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white mb-6 border-b border-stone-850 pb-2">Send us a Message</h3>
              
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold uppercase text-white font-display">Message Dispatched</h3>
                  <p className="text-stone-300 text-xs font-sans leading-relaxed max-w-sm mx-auto">
                    Thank you, {name}. Our coordination supervisor has flagged your inquiry context and will contact you directly at <strong>{email}</strong> within 4 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-amber-500 hover:text-amber-400 font-mono text-xs uppercase underline block mx-auto pt-2"
                  >
                    Submit another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Sterling Archer"
                        className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500 text-xs px-3 py-2.5 rounded text-stone-105 placeholder-stone-700 focus:outline-none focus:ring-0 font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. sterling@archer-agency.com"
                        className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500 text-xs px-3 py-2.5 rounded text-stone-105 placeholder-stone-700 focus:outline-none focus:ring-0 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Subject</label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. VIP Pickups at LAX or Fleet Reservation Quote"
                      className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500 text-xs px-3 py-2.5 rounded text-stone-105 placeholder-stone-700 focus:outline-none focus:ring-0 font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Detailed Message</label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please draft details, itinerary schedules, custom beverage lists, or specific driver requirements here..."
                      className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500 text-xs px-3 py-2.5 rounded text-stone-105 placeholder-stone-700 focus:outline-none focus:ring-0 font-sans resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold uppercase text-[10px] tracking-widest py-3 rounded transition-colors flex items-center justify-center gap-2 font-mono"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Dispatch Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* FAQs details below contact details */}
      <section className="bg-stone-900/10 border-t border-stone-900 py-16 md:py-20 mt-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-amber-500 font-mono text-xs uppercase tracking-widest block font-bold">Frequently Asked questions</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white font-display">FAQ Matrix</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div key={index} className="space-y-2 p-5 bg-stone-900/20 border border-stone-900 rounded-xl">
                <div className="flex items-center gap-2 text-sm font-bold text-white font-sans">
                  <HelpCircle className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                  <h4>{faq.q}</h4>
                </div>
                <p className="text-xs text-stone-400 pl-6 leading-relaxed font-sans font-light">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
