import React, { useState, useRef, useEffect } from "react";
import { Message } from "../types";
import { getFleet } from "../lib/dataService";
import { Send, Bot, Sparkles, User, Calendar, MessageSquare, AlertCircle, RefreshCw } from "lucide-react";
import { motion } from "motion/react";

interface AICoordinatorProps {
  setPath: (path: string) => void;
  setBookingPrefill?: (prefill: any) => void;
}

export default function AICoordinator({ setPath, setBookingPrefill }: AICoordinatorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-msg",
      role: "assistant",
      content: "Welcome to the **95 Star Chauffuer Luxury Operations Office**. I am your elite Travel Concierge Assistant.\n\nTell me about your schedule, guest counts, target flight terminal logistics, or luggage counts. I will formulate a customized prestige itinerary recommendation and recommend the ideal vehicle class for you.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorMessage("");
    const userMsgId = `user_${Math.random().toString(36).substr(2, 9)}`;
    const userMessage: Message = {
      id: userMsgId,
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setUserInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/coordinator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      if (!response.ok) {
        throw new Error("Dispatch operations report: failed to connect to coordinator API.");
      }

      const data = await response.json();
      const assistantText = data.text || "Operations is currently checking fleet coordinates, please request again.";

      // Sniff text for vehicle keywords to provide a quick pre-fill hook!
      let matchedId: string | undefined = undefined;
      const loweredText = assistantText.toLowerCase();
      if (loweredText.includes("s-class") || loweredText.includes("mercedes")) {
        matchedId = "s-class";
      } else if (loweredText.includes("escalade") || loweredText.includes("cadillac") || loweredText.includes("suv")) {
        matchedId = "escalade";
      } else if (loweredText.includes("stretch") || loweredText.includes("limo") || loweredText.includes("lincoln")) {
        matchedId = "stretch-limo";
      } else if (loweredText.includes("sprinter") || loweredText.includes("van")) {
        matchedId = "sprinter-jet";
      }

      const aiMsgId = `ai_${Math.random().toString(36).substr(2, 9)}`;
      setMessages((prev) => [
        ...prev,
        {
          id: aiMsgId,
          role: "assistant",
          content: assistantText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          recommendedVehicleId: matchedId,
        },
      ]);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Operations dispatch error. Fallback assistant offline.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitInput = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(userInput);
  };

  const applyRecommendation = (vehicleId: string) => {
    if (setBookingPrefill) {
      setBookingPrefill({ vehicleId });
    }
    setPath("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const presetQuestions = [
    "I'm arriving at LAX with 3 colleagues and 5 bags. Suggest a vehicle.",
    "Recommend a ride for a private winery wedding tour for 8 people.",
    "Help me schedule a 6-hour executive stops roadshow on call.",
    "Why choose S-Class over an Escalade?"
  ];

  return (
    <div id="ai-concierge-view" className="bg-stone-950 text-stone-105 font-sans pt-28 pb-16 min-h-screen flex flex-col">
      <div className="max-w-4xl mx-auto px-6 w-full flex-1 flex flex-col">
        
        {/* Page Header banner */}
        <div className="text-center space-y-2 mb-6 shrink-0">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded text-amber-550 font-mono text-xs uppercase tracking-widest font-bold">
            <Sparkles className="w-4 h-4 text-amber-500" />
            24/7 AI Travel concierge Desk
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white font-display">Elite Travel Planner</h2>
          <p className="text-stone-500 text-xs font-sans max-w-md mx-auto">
            Our neural transport assistant advises you immediately on appropriate vehicle classes, luggage capacities, and optimal routing structures.
          </p>
        </div>

        {/* Chat Interface Container Grid */}
        <div className="flex-1 bg-stone-900 border border-stone-850 rounded-2xl overflow-hidden flex flex-col shadow-2xl h-[550px] relative">
          
          {/* Header Bar */}
          <div className="px-5 py-4 bg-stone-950/60 border-b border-stone-850 flex items-center gap-3 shrink-0">
            <div className="h-8 w-8 bg-stone-900 border border-amber-500/20 rounded flex items-center justify-center text-amber-500">
              <Bot className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase text-white font-sans tracking-wide leading-none">Operations Coordinator AI</h3>
              <span className="text-[9px] uppercase tracking-wider text-emerald-500 font-mono">Secured Connection Active</span>
            </div>
          </div>

          {/* Chat scrolling feed */}
          <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-hide">
            {messages.map((m) => {
              const isUser = m.role === "user";
              const activeFleet = getFleet();
              const recommendedVehicle = m.recommendedVehicleId ? activeFleet.find((v) => v.id === m.recommendedVehicleId) : null;
              
              return (
                <div key={m.id} className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-3`}>
                  {!isUser && (
                    <div className="h-8 w-8 bg-stone-900 border border-amber-500/20 rounded flex items-center justify-center text-amber-500 shrink-0 mt-1">
                      <Bot className="w-4.5 h-4.5" />
                    </div>
                  )}

                  <div className="space-y-2 max-w-[80%]">
                    <div
                      className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed ${
                        isUser
                          ? "bg-amber-500 text-stone-950 border-amber-500 font-medium rounded-tr-none px-4 py-3"
                          : "bg-stone-950/40 border-stone-850 text-stone-300 rounded-tl-none font-light whitespace-pre-wrap px-4 py-3"
                      }`}
                    >
                      {/* Very basic MD highlights handler simulation */}
                      {m.content.split("\n\n").map((para, pIdx) => (
                        <p key={pIdx} className="mb-2 last:mb-0">
                          {para.split("**").map((text, tIdx) => {
                            if (tIdx % 2 === 1) {
                              return <strong key={tIdx} className={isUser ? "text-stone-950 font-bold" : "text-amber-500 font-bold font-sans"}>{text}</strong>;
                            }
                            return text;
                          })}
                        </p>
                      ))}
                    </div>

                    {/* Pre-fill Action recommend trigger */}
                    {!isUser && m.recommendedVehicleId && recommendedVehicle && (
                      <div className="bg-stone-950 p-3 rounded-xl border border-stone-850/60 flex items-center gap-3 justify-between">
                        <span className="text-[10px] font-mono text-stone-400">
                          Recommended Class: <strong className="text-white">{recommendedVehicle.name}</strong>
                        </span>
                        <button
                          onClick={() => applyRecommendation(m.recommendedVehicleId!)}
                          className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-sans font-bold uppercase text-[9px] px-3 py-1.5 rounded transition-all tracking-wider shrink-0"
                        >
                          Book Vehicle
                        </button>
                      </div>
                    )}

                    <span className={`block text-[9px] font-mono text-stone-500 ${isUser ? "text-right" : "text-left"}`}>
                      {m.timestamp}
                    </span>
                  </div>

                  {isUser && (
                    <div className="h-8 w-8 bg-stone-950 border border-stone-850 rounded-full flex items-center justify-center text-stone-300 shrink-0 mt-1 font-mono text-[10px] uppercase font-bold">
                      ME
                    </div>
                  )}
                </div>
              );
            })}

            {/* AI Loading state */}
            {isLoading && (
              <div className="flex justify-start items-center gap-3">
                <div className="h-8 w-8 bg-stone-900 border border-amber-500/20 rounded flex items-center justify-center text-amber-500 shrink-0">
                  <Bot className="w-4.5 h-4.5 animate-spin" />
                </div>
                <div className="bg-stone-950/20 border border-stone-900 px-4 py-3 rounded-2xl rounded-tl-none font-mono text-xs text-stone-550 italic">
                  Answering travel coordinates...
                </div>
              </div>
            )}

            {/* Operation Desk Error messages */}
            {errorMessage && (
              <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-lg flex items-center gap-2.5 text-rose-400 text-xs">
                <AlertCircle className="w-4.5 h-4.5 text-rose-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>

          {/* Quick preset questions layout */}
          {messages.length === 1 && !isLoading && (
            <div className="px-5 py-4 border-t border-stone-850/60 bg-stone-950/30 shrink-0">
              <span className="text-[9px] font-mono font-bold uppercase text-stone-500 block mb-2">Popular Suggestions</span>
              <div className="flex flex-wrap gap-2">
                {presetQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSendMessage(q)}
                    className="bg-stone-950 border border-stone-850 hover:border-amber-500/30 text-[10px] text-stone-400 hover:text-white px-2.5 py-1.5 rounded transition-all text-left font-sans font-light"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Form Entry box */}
          <div className="px-5 py-4 border-t border-stone-850 bg-stone-950 shrink-0">
            <form onSubmit={handleSubmitInput} className="flex gap-3">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask about airport limits, S-Class passenger specs, routing times, champagne lists..."
                className="flex-1 bg-stone-900 border border-stone-800 focus:border-amber-500 text-xs px-4 py-3 rounded focus:outline-none placeholder-stone-605 font-sans"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 p-3 rounded transition-colors flex items-center justify-center shrink-0"
              >
                <Send className="w-4.5 h-4.5 text-stone-950" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
