import React, { useState, useEffect } from "react";
import { LogIn, UserPlus, LogOut, CheckCircle, Clock, ShieldAlert, MapPin, Award, User, RefreshCw } from "lucide-react";
import { Booking } from "../types";
import { getFleet, getChauffeurs } from "../lib/dataService";

interface LoginProps {
  isLoggedIn: boolean;
  onLogin: (email: string) => void;
  onLogout: () => void;
  userEmail: string;
}

export default function Login({ isLoggedIn, onLogin, onLogout, userEmail }: LoginProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [errorInput, setErrorInput] = useState("");

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeTab, setActiveTab] = useState<"trips" | "profile">("trips");

  // Load Bookings from LocalStorage
  const loadUserBookings = () => {
    try {
      const stored = localStorage.getItem("95star_bookings");
      if (stored) {
        const parsed = JSON.parse(stored) as Booking[];
        // Filter bookings representing current loggedin user
        const filtered = parsed.filter((b) => b.email.toLowerCase() === userEmail.toLowerCase());
        setBookings(filtered);
      } else {
        setBookings([]);
      }
    } catch (e) {
      console.error("Error loading user bookings matches:", e);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      loadUserBookings();
    }
  }, [isLoggedIn, userEmail]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorInput("All fields are required.");
      return;
    }
    setErrorInput("");
    if (email.toLowerCase() === "admin@95star.com" && password !== "admin") {
      setErrorInput("Invalid administrator credentials. Try: admin / admin@95star.com");
      return;
    }
    // Simulation login
    onLogin(email);
  };

  const handleCancelBooking = (bookingId: string) => {
    try {
      const stored = localStorage.getItem("95star_bookings");
      if (stored) {
        let parsed = JSON.parse(stored) as Booking[];
        parsed = parsed.map((bk) => {
          if (bk.id === bookingId) {
            return { ...bk, status: "cancelled" as const };
          }
          return bk;
        });
        localStorage.setItem("95star_bookings", JSON.stringify(parsed));
        loadUserBookings();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div id="login-or-dashboard-view" className="bg-stone-950 text-stone-105 font-sans pt-28 pb-16 min-h-screen flex flex-col">
      {!isLoggedIn ? (
        /* ================= auth form ================= */
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="bg-stone-900 border border-stone-850 p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md">
            
            <div className="text-center space-y-2 mb-8">
              <div className="h-10 w-10 bg-stone-950 border border-amber-500/30 flex items-center justify-center rounded-lg mx-auto">
                <span className="text-amber-500 text-sm font-semibold tracking-wider font-mono">95</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold uppercase text-white font-display">
                {isSignUp ? "Register Private Key" : "Log In to 95 Star"}
              </h2>
              <p className="text-stone-500 text-xs font-sans">
                {isSignUp ? "Create a credentials profile to organize your journeys" : "Open your secure luxury travel panel and logs"}
              </p>
            </div>

            {errorInput && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs px-3 py-2 rounded-lg mb-4 text-center">
                {errorInput}
              </div>
            )}

            {!isSignUp && (
              <div className="bg-amber-500/10 border border-amber-500/25 p-3 rounded-lg mb-4 text-left font-sans">
                <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-bold block mb-1">💡 ADMINISTRATIVE TOKEN</span>
                <p className="text-[10.5px] text-stone-305 leading-normal">
                  Verify operations or manage fleet rosters utilizing administrative rights:
                </p>
                <div className="mt-2 text-[10px] font-mono text-stone-450 bg-stone-950 p-1.5 rounded border border-stone-850 flex justify-between">
                  <span>email: <strong className="text-white selection:bg-amber-500">admin@95star.com</strong></span>
                  <span>pass: <strong className="text-white selection:bg-amber-500">admin</strong></span>
                </div>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Admiral Nelson"
                    className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500 text-xs px-3 py-2.5 rounded text-stone-105 placeholder-stone-700 focus:outline-none focus:ring-0 font-sans"
                  />
                </div>
              )}

              <div>
                <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Your Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. admiral@fleet.com"
                  className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500 text-xs px-3 py-2.5 rounded text-stone-105 placeholder-stone-700 focus:outline-none focus:ring-0 font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                  className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500 text-xs px-3 py-2.5 rounded text-stone-105 placeholder-stone-700 focus:outline-none focus:ring-0 font-sans"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold uppercase text-xs tracking-widest py-3 rounded transition-colors font-sans mt-2"
              >
                {isSignUp ? "Establish Account Credentials" : "Enter Secure Workspace"}
              </button>
            </form>

            <div className="border-t border-stone-850 mt-6 pt-4 text-center">
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-amber-500 hover:text-amber-400 text-xs font-mono uppercase underline"
              >
                {isSignUp ? "Already have credentials? Log In" : "Need a private client profile? Register"}
              </button>
            </div>

          </div>
        </div>
      ) : (
        /* ================= logged in dashboard ================= */
        <div className="flex-1 max-w-7xl mx-auto px-6 w-full py-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8 pb-4 border-b border-stone-900">
            <div>
              <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-bold">Secure Access console</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold uppercase text-white font-display">Client Dashboard</h1>
              <p className="text-stone-500 text-xs font-sans mt-0.5">Welcome back, <strong className="text-stone-300 font-mono">{userEmail}</strong></p>
            </div>
            
            <button
              onClick={onLogout}
              className="md:self-end flex items-center justify-center gap-1.5 border border-rose-500/30 hover:bg-rose-500/10 text-rose-400 text-xs font-mono px-4 py-2 rounded transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Disconnect Private Token
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Sidebar quick profile card - Col 1 */}
            <div className="lg:col-span-1 space-y-4">
              <div className="bg-stone-900 rounded-xl border border-stone-850 p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-500 text-stone-950 font-mono text-sm font-bold flex items-center justify-center">
                    {userEmail.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <span className="text-xs uppercase font-mono text-stone-500">Premium Client</span>
                    <h4 className="text-sm font-bold text-white leading-tight font-sans truncate max-w-[150px]">{userEmail.split("@")[0]}</h4>
                  </div>
                </div>

                <div className="border-t border-stone-850/60 pt-4 space-y-2">
                  <button
                    onClick={() => setActiveTab("trips")}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-mono uppercase rounded transition-colors ${
                      activeTab === "trips"
                        ? "bg-amber-500 text-stone-950 font-bold"
                        : "text-stone-400 hover:bg-stone-950 hover:text-white"
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    Reservation History
                  </button>
                  <button
                    onClick={() => setActiveTab("profile")}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-mono uppercase rounded transition-colors ${
                      activeTab === "profile"
                        ? "bg-amber-500 text-stone-950 font-bold"
                        : "text-stone-400 hover:bg-stone-950 hover:text-white"
                    }`}
                  >
                    <User className="w-4 h-4" />
                    Security Preferences
                  </button>
                </div>
              </div>

              {/* Assistance promo */}
              <div className="bg-stone-900/40 rounded-xl border border-stone-900 p-5 text-center space-y-2">
                <h4 className="text-xs font-mono text-amber-500 font-bold uppercase">24/7 Priority Support</h4>
                <p className="text-[10px] text-stone-500 font-sans leading-normal">Your dedicated dispatcher is standing by. Feel free to request changes or security upgrades.</p>
                <p className="text-xs text-white font-mono font-bold">+1 (555) 123-4567</p>
              </div>
            </div>

            {/* Dashboard Content Panel - Col 3 */}
            <div className="lg:col-span-3">
              {activeTab === "trips" ? (
                /* ============= bookings trips tab ============= */
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-stone-900/40 p-4 border border-stone-900 rounded-lg">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">Your Booked Journeys ({bookings.length})</h3>
                    <button onClick={loadUserBookings} className="p-1.5 border border-stone-800 rounded bg-stone-950 text-stone-400 hover:text-amber-500">
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {bookings.length === 0 ? (
                    <div className="bg-stone-900/20 border border-stone-900 p-12 text-center rounded-xl space-y-3">
                      <Clock className="w-8 h-8 text-stone-605 mx-auto opacity-50" />
                      <h4 className="text-sm font-bold uppercase text-white font-display">No bookings found</h4>
                      <p className="text-xs text-stone-500 max-w-xs mx-auto font-sans leading-relaxed">
                        It looks like you haven't requested any luxury ground rides yet. Generate a customized quote and select a vehicle to get started.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {bookings.map((booking) => {
                        const activeFleet = getFleet();
                        const activeChauffeurs = getChauffeurs();
                        const vehicle = activeFleet.find((v) => v.id === booking.vehicleId);
                        const chauffeur = booking.chauffeurId ? activeChauffeurs.find((c) => c.id === booking.chauffeurId) : null;
                        
                        return (
                          <div key={booking.id} className="bg-stone-900 border border-stone-850 p-6 rounded-xl shadow-xl space-y-4">
                            
                            {/* Card Header row */}
                            <div className="flex flex-col sm:flex-row sm:justify-between pb-4 border-b border-stone-850/60 justify-between items-start gap-2">
                              <div>
                                <span className="font-mono text-[10px] text-stone-500 uppercase">Reservation ID</span>
                                <h4 className="text-sm font-bold uppercase text-amber-500 font-mono tracking-wider">{booking.code}</h4>
                              </div>
                              <div className="flex items-center gap-2 font-mono text-[10px] uppercase">
                                <span className="text-stone-500">Routing Mode:</span>
                                <span className="text-stone-300 font-bold">{booking.serviceType.replace("-", " ")}</span>
                              </div>
                              
                              {/* Status badge */}
                              <div>
                                {booking.status === "confirmed" && (
                                  <span className="inline-flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-mono uppercase px-2.5 py-1 rounded">
                                    <Clock className="w-3 h-3" /> Confirmed
                                  </span>
                                )}
                                {booking.status === "chauffeur_assigned" && (
                                  <span className="inline-flex items-center gap-1 bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 text-[10px] font-mono uppercase px-2.5 py-1 rounded">
                                    <Award className="w-3 h-3 anim-pulse" /> Chauffeur Assigned
                                  </span>
                                )}
                                {booking.status === "completed" && (
                                  <span className="inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-mono uppercase px-2.5 py-1 rounded">
                                    <CheckCircle className="w-3 h-3" /> Complete
                                  </span>
                                )}
                                {booking.status === "cancelled" && (
                                  <span className="inline-flex items-center gap-1 bg-stone-950 border border-stone-800 text-stone-500 text-[10px] font-mono uppercase px-2.5 py-1 rounded">
                                    <ShieldAlert className="w-3 h-3" /> Cancelled
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Details parameters row */}
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs font-sans">
                              {/* Left block 8 cols */}
                              <div className="md:col-span-8 space-y-2">
                                <div className="flex items-start gap-2 text-stone-300">
                                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                  <span>
                                    <strong>Pick Up:</strong> {booking.pickupAddress}
                                  </span>
                                </div>
                                <div className="flex items-start gap-2 text-stone-300">
                                  <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                                  <span>
                                    <strong>Drop Off:</strong> {booking.dropoffAddress}
                                  </span>
                                </div>
                                <div className="text-stone-400 pl-6 flex gap-4 text-[11px] font-mono">
                                  <span>Date: <strong className="text-white">{booking.pickupDate}</strong></span>
                                  <span>Time: <strong className="text-white">{booking.pickupTime}</strong></span>
                                  {booking.hourlyHours && <span>Duration: <strong className="text-white">{booking.hourlyHours} Hrs</strong></span>}
                                </div>
                              </div>

                              {/* Right block 4 cols - Pricing/vehicle */}
                              <div className="md:col-span-4 bg-stone-950 p-3 rounded-lg border border-stone-850/60 flex flex-col justify-between items-end">
                                <div className="text-right w-full">
                                  <span className="text-[9px] font-mono text-stone-500 uppercase block">Vehicle Selection</span>
                                  <span className="text-white font-bold block truncate max-w-[200px]">{vehicle ? vehicle.name : "Luxury Limousine"}</span>
                                </div>
                                <div className="text-right w-full pt-1 border-t border-stone-850 mt-1">
                                  <span className="text-[10px] font-mono text-stone-500 uppercase">Grand Receipt Cost</span>
                                  <span className="text-amber-500 text-sm font-mono font-bold block">${booking.totalCost} USD</span>
                                </div>
                              </div>
                            </div>

                            {/* Driver Profile assigned widget */}
                            {booking.status === "chauffeur_assigned" && chauffeur && (
                              <div className="bg-stone-950 p-4 border border-indigo-500/20 rounded-lg flex items-center gap-4 justify-between">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={chauffeur.image}
                                    alt={chauffeur.name}
                                    className="w-10 h-10 rounded-full object-cover border border-amber-500/25 grayscale"
                                  />
                                  <div>
                                    <span className="text-[9px] font-mono text-indigo-400 uppercase tracking-widest block font-bold">Assigned Chauffeur Elite</span>
                                    <h5 className="text-xs font-bold text-white font-sans">{chauffeur.name}</h5>
                                    <p className="text-[10px] text-stone-400 font-sans line-clamp-1">{chauffeur.bio}</p>
                                  </div>
                                </div>
                                <div className="text-right shrink-0">
                                  <span className="text-[9px] font-mono text-stone-500 block uppercase">COMMUNICATION</span>
                                  <span className="text-white font-mono text-xs">+1 (555) DRIVER</span>
                                </div>
                              </div>
                            )}

                            {/* Booking cancel actions */}
                            {booking.status === "confirmed" && (
                              <div className="pt-2 flex justify-end">
                                <button
                                  onClick={() => handleCancelBooking(booking.id)}
                                  className="text-[10px] font-mono text-stone-500 hover:text-rose-400 uppercase duration-150 transition-colors"
                                >
                                  Cancel Booking Request
                                </button>
                              </div>
                            )}

                          </div>
                        );
                      })}
                    </div>
                  )}

                </div>
              ) : (
                /* ============= billing preferences tab ============= */
                <div className="bg-stone-900 border border-stone-850 p-6 sm:p-8 rounded-xl space-y-6">
                  <div className="border-b border-stone-850 pb-4">
                    <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white">Client Security Credentials</h3>
                    <p className="text-stone-500 text-xs font-sans mt-0.5">Edit preferences used across all 95 Star dispatch offices.</p>
                  </div>

                  <div className="space-y-4 font-sans text-xs sm:text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Default Passenger Class</label>
                        <select className="w-full bg-stone-950 border border-stone-850 p-2.5 text-xs text-white rounded focus:outline-none">
                          <option>VIP Executive Suite</option>
                          <option>Standard Discretion Suite</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Default Mineral Water Preference</label>
                        <select className="w-full bg-stone-950 border border-stone-850 p-2.5 text-xs text-white rounded focus:outline-none">
                          <option>Still (Standard Evian / Fiji)</option>
                          <option>Sparkling (Badoit / San Pellegrino)</option>
                          <option>None required</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-stone-500 uppercase mb-1">Strict Physical Flight Supervision</label>
                      <div className="flex items-center gap-3 bg-stone-950 p-3 rounded border border-stone-850">
                        <input type="checkbox" defaultChecked className="accent-amber-500" />
                        <span className="text-xs text-stone-400">Yes, automatically synchronize ride times with tail flights and trigger gate alerts.</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button className="bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold uppercase tracking-wide px-5 py-3 rounded">
                        Save Preference Matrix
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
