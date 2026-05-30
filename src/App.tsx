import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Services from "./components/Services";
import Fleet from "./components/Fleet";
import Chauffeurs from "./components/Chauffeurs";
import Business from "./components/Business";
import About from "./components/About";
import Contact from "./components/Contact";
import Booking from "./components/Booking";
import Login from "./components/Login";
import AICoordinator from "./components/AICoordinator";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>("home");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [bookingPrefill, setBookingPrefill] = useState<any>(null);

  // Check login states on mount
  useEffect(() => {
    try {
      const savedEmail = localStorage.getItem("95star_user_email");
      if (savedEmail) {
        setIsLoggedIn(true);
        setUserEmail(savedEmail);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleLogin = (email: string) => {
    setIsLoggedIn(true);
    setUserEmail(email);
    localStorage.setItem("95star_user_email", email);
    // Auto shift to client dashboard or home
    setCurrentPath("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
    localStorage.removeItem("95star_user_email");
    setCurrentPath("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Pre-fill state hook to help routing
  const handleSetBookingPrefill = (prefill: any) => {
    setBookingPrefill(prefill);
    setCurrentPath("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearBookingPrefill = () => {
    setBookingPrefill(null);
  };

  // Route router switcher
  const renderCurrentPage = () => {
    switch (currentPath) {
      case "home":
        return <Home setPath={setCurrentPath} setBookingPrefill={handleSetBookingPrefill} />;
      case "services":
        return <Services setPath={setCurrentPath} setBookingPrefill={handleSetBookingPrefill} />;
      case "fleet":
        return <Fleet setPath={setCurrentPath} setBookingPrefill={handleSetBookingPrefill} />;
      case "chauffeurs":
        return <Chauffeurs />;
      case "business":
        return <Business />;
      case "about":
        return <About />;
      case "contact":
        return <Contact />;
      case "booking":
        return (
          <Booking
            setPath={setCurrentPath}
            bookingPrefill={bookingPrefill}
            clearBookingPrefill={clearBookingPrefill}
            userEmail={userEmail}
            isLoggedIn={isLoggedIn}
          />
        );
      case "login":
      case "dashboard":
      case "admin":
        if (isLoggedIn && userEmail.toLowerCase() === "admin@95star.com") {
          return <AdminDashboard onLogout={handleLogout} />;
        }
        return (
          <Login
            isLoggedIn={isLoggedIn}
            onLogin={handleLogin}
            onLogout={handleLogout}
            userEmail={userEmail}
          />
        );
      case "chat":
      case "coordinator":
        return <AICoordinator setPath={setCurrentPath} setBookingPrefill={handleSetBookingPrefill} />;
      default:
        return <Home setPath={setCurrentPath} setBookingPrefill={handleSetBookingPrefill} />;
    }
  };

  return (
    <div className="bg-stone-950 text-stone-100 min-h-screen selection:bg-amber-500 selection:text-stone-950 flex flex-col justify-between">
      {/* Universal Sticky Header Navigation */}
      <Header
        currentPath={currentPath}
        setPath={setCurrentPath}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        userEmail={userEmail}
      />

      {/* Main Switchable Contents Container */}
      <main className="flex-1 w-full bg-stone-950 text-stone-105">
        {renderCurrentPage()}
      </main>

      {/* Universal Footer */}
      <Footer setPath={setCurrentPath} />
    </div>
  );
}
