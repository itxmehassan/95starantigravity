import React, { useState, useEffect } from "react";
import { Menu, X, Sparkles, LogIn, Calendar, Bot } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  currentPath: string;
  setPath: (path: string) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
  userEmail?: string;
}

export default function Header({ currentPath, setPath, isLoggedIn, onLogout, userEmail }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isAdmin = isLoggedIn && userEmail?.toLowerCase() === "admin@95star.com";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", path: "home" },
    { label: "Services", path: "services" },
    { label: "Fleet", path: "fleet" },
    { label: "Chauffeurs", path: "chauffeurs" },
    { label: "Business", path: "business" },
    { label: "About", path: "about" },
    { label: "Contact", path: "contact" },
  ];

  const handleNavClick = (path: string) => {
    setPath(path);
    setIsOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-stone-950/95 backdrop-blur-md border-b border-stone-800 shadow-xl py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 group text-left focus:outline-none"
          >
            <div className="relative">
              <div className="h-9 w-9 bg-stone-900 border border-amber-500/50 flex items-center justify-center rounded-lg group-hover:border-amber-400 transition-colors">
                <span className="text-amber-500 text-sm font-semibold tracking-wider font-mono">95</span>
              </div>
              <div className="absolute -top-1 -right-1">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
              </div>
            </div>
            <div>
              <span className="text-lg font-bold uppercase tracking-[0.2em] text-stone-100 group-hover:text-amber-400 transition-colors block leading-none font-display">
                95 Star
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500 font-mono block mt-0.5">
                Chauffeur
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-sans">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`relative text-sm tracking-wider uppercase py-2 transition-colors ${
                  currentPath === item.path
                    ? "text-amber-500 font-medium"
                    : "text-stone-300 hover:text-stone-100"
                }`}
              >
                {item.label}
                {currentPath === item.path && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => handleNavClick("chat")}
              className={`p-2 rounded-full border transition-all ${
                currentPath === "chat"
                  ? "bg-amber-500/10 border-amber-500/50 text-amber-500"
                  : "bg-stone-900/40 border-stone-800 text-stone-300 hover:text-amber-500 hover:border-amber-500/30"
              }`}
              title="AI Assistant Planner"
            >
              <Bot className="w-4 h-4" />
            </button>

            {isLoggedIn ? (
              <button
                onClick={() => handleNavClick(isAdmin ? "admin" : "dashboard")}
                className="flex items-center gap-1.5 text-xs text-stone-300 font-mono tracking-wider border border-stone-880 bg-stone-900/50 hover:bg-stone-900 hover:text-white transition-colors uppercase px-4 py-2 rounded"
              >
                <div className={`h-1.5 w-1.5 rounded-full animate-pulse ${isAdmin ? "bg-amber-500" : "bg-emerald-500"}`} />
                {isAdmin ? "Admin Desk" : "Dashboard"}
              </button>
            ) : (
              <button
                onClick={() => handleNavClick("login")}
                className={`flex items-center gap-1.5 text-xs font-mono tracking-wider transition-colors uppercase px-4 py-2 rounded text-stone-300 hover:text-white hover:bg-stone-900 ${
                  currentPath === "login" ? "text-amber-500" : ""
                }`}
              >
                <LogIn className="w-3.5 h-3.5" />
                Log In
              </button>
            )}

            <button
              onClick={() => handleNavClick("booking")}
              className="bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-stone-950 font-semibold uppercase font-sans text-xs px-5 py-2.5 tracking-widest rounded transition-all duration-150 flex items-center gap-2 shadow-lg shadow-amber-500/10"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => handleNavClick("chat")}
              className="p-1.5 text-stone-400 hover:text-amber-500 rounded"
            >
              <Bot className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 border border-stone-800 rounded bg-stone-900/60 text-stone-300 hover:text-white"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-stone-950 border-b border-stone-800 mt-2.5 overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col gap-4 font-sans divide-y divide-stone-900">
              <div className="flex flex-col gap-3 py-2">
                {navItems.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={`text-left text-sm font-medium uppercase tracking-wider py-1.5 ${
                      currentPath === item.path ? "text-amber-500" : "text-stone-300"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-col gap-3 pt-4 pb-2">
                <button
                  onClick={() => handleNavClick("chat")}
                  className="flex items-center gap-2 text-stone-300 text-sm font-medium uppercase tracking-wider"
                >
                  <Bot className="w-4 h-4 text-amber-500" />
                  AI Concierge Assistant
                </button>
                {isLoggedIn ? (
                  <div className="flex items-center justify-between font-sans">
                    <button
                      onClick={() => handleNavClick(isAdmin ? "admin" : "dashboard")}
                      className="text-stone-300 text-sm font-medium uppercase tracking-wider text-left"
                    >
                      {isAdmin ? "Admin Desk" : "My Dashboard"}
                    </button>
                    <button
                      onClick={onLogout}
                      className="text-stone-500 text-xs font-mono uppercase"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleNavClick("login")}
                    className="flex items-center gap-2 text-stone-300 text-sm font-medium uppercase tracking-wider"
                  >
                    <LogIn className="w-4 h-4 text-amber-500" />
                    Log In
                  </button>
                )}
                <button
                  onClick={() => handleNavClick("booking")}
                  className="w-full bg-amber-500 text-stone-950 font-bold uppercase tracking-widest text-center py-3 rounded-lg text-xs mt-2"
                >
                  Book Luxury Ride
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
