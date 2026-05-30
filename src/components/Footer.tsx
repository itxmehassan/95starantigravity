import React from "react";
import { Mail, Phone, MapPin, ShieldCheck, Heart, Sparkles, Send } from "lucide-react";

interface FooterProps {
  setPath: (path: string) => void;
}

export default function Footer({ setPath }: FooterProps) {
  const handleLogoClick = () => {
    setPath("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="main-footer" className="bg-stone-950 border-t border-stone-900 text-stone-400">
      {/* Visual top accent bar */}
      <div className="h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <button
              onClick={handleLogoClick}
              className="flex items-center gap-2 text-left focus:outline-none"
            >
              <div className="h-9 w-9 bg-stone-900 border border-amber-500/40 flex items-center justify-center rounded-lg">
                <span className="text-amber-500 text-sm font-semibold tracking-wider font-mono">95</span>
              </div>
              <div>
                <span className="text-lg font-bold uppercase tracking-[0.2em] text-stone-100 block leading-none font-display">
                  95 Star
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500 font-mono block mt-0.5">
                  Chauffeur
                </span>
              </div>
            </button>
            
            <p className="text-sm font-sans text-stone-400 leading-relaxed max-w-sm">
              Experience the ultimate in luxury ground transportation. Late-model prestige fleet, elite handpicked chauffeurs, and absolute operational discretion. Reliable, stylish, and always immaculate.
            </p>

            <div className="flex items-center gap-3">
              <span className="p-1.5 rounded bg-stone-900 border border-stone-800 text-amber-500 hover:text-amber-400 cursor-pointer">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <span className="p-1.5 rounded bg-stone-900 border border-stone-800 text-amber-500 hover:text-amber-400 cursor-pointer">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="font-mono text-xs text-amber-500/80">Premium Standard Elite</span>
            </div>
          </div>

          {/* Luxury Services */}
          <div>
            <h3 className="text-sm font-mono font-bold uppercase text-stone-100 tracking-wider mb-6">
              Services
            </h3>
            <ul className="space-y-3 text-sm font-sans">
              {[
                { name: "Airport Transfers", tag: "airport-transfer" },
                { name: "Corporate Travel", tag: "chauffeur-service" },
                { name: "Wedding Limousines", tag: "limousine-service" },
                { name: "Event Transportation", tag: "hourly-hire" }
              ].map((service, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => {
                      setPath("services");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="hover:text-amber-500 hover:translate-x-1 duration-150 transition-all text-left"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-mono font-bold uppercase text-stone-100 tracking-wider mb-6">
              Company
            </h3>
            <ul className="space-y-3 text-sm font-sans">
              {[
                { name: "About Us", path: "about" },
                { name: "Our Fleet", path: "fleet" },
                { name: "Chauffeurs", path: "chauffeurs" },
                { name: "Business Solutions", path: "business" },
                { name: "Contact", path: "contact" }
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => {
                      setPath(link.path);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="hover:text-amber-500 hover:translate-x-1 duration-150 transition-all text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details & newsletter */}
          <div className="space-y-6">
            <h3 className="text-sm font-mono font-bold uppercase text-stone-100 tracking-wider">
              Contact
            </h3>
            
            <ul className="space-y-4 text-sm font-sans">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-500 mt-1 shrink-0" />
                <span className="text-stone-300 leading-tight">
                  123 Luxury Ave,<br />Beverly Hills, CA 90210
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-stone-300 font-mono">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-stone-300 font-mono">contact@95star.com</span>
              </li>
            </ul>

            {/* Newsletter input */}
            <div className="pt-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Join elite newsletter..."
                  className="bg-stone-900 border border-stone-800 text-stone-200 text-xs px-3 py-2.5 rounded w-full focus:outline-none focus:border-amber-500 font-sans"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bg-amber-500 hover:bg-amber-400 duration-150 p-1.5 rounded text-stone-950"
                >
                  <Send className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Lower copyright row */}
        <div className="border-t border-stone-900 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-stone-500">
          <div className="flex gap-4">
            <span className="hover:text-stone-300 cursor-pointer">Terms of Service</span>
            <span>&bull;</span>
            <span className="hover:text-stone-300 cursor-pointer">Privacy Policy</span>
            <span>&bull;</span>
            <span className="hover:text-stone-300 cursor-pointer">FAA Flight protocols</span>
          </div>
          <div>
            &copy; {new Date().getFullYear()} 95 Star Chauffeur. Absolute Discretion assured.
          </div>
        </div>

      </div>
    </footer>
  );
}
