import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header requested by skill guidelines
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini GenAI SDK initialized successfully.");
  } else {
    console.warn("⚠️ GEMINI_API_KEY is not defined. Falling back to local assistant simulation.");
  }
} catch (err) {
  console.error("Failed to initialize Gemini SDK:", err);
}

// REST API endpoint for the Travel Coordinator AI
app.post("/api/coordinator", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is mandatory for AI operations." });
  }

  // Generate system training context
  const systemInstruction = `You are the highly sophisticated, courteous, and veteran Lead Dispatcher & Travel Facilitator of "95 Star Chauffuer" (a premier global luxury ground transportation service).
Our Fleet details:
1. "Mercedes-Benz S-Class" (Executive Sedan, 3 passenger max, 3 bag pieces max, $150/hr base quote).
2. "Cadillac Escalade ESV" (Luxury SUV, 6 passenger max, 6 bag pieces max, $185/hr base quote).
3. "Lincoln Town Car Stretch" (Elite Limousine, 8 passenger max, 4 bag pieces max, $250/hr base quote). Features an on-board mini-bar filled with champagne and visual laser accents.
4. "Mercedes-Benz Sprinter Jet" (Executive Sprinter boardroom van, 12 passenger max, 10 bag pieces max, $220/hr base). Best for heavy team logistics.

Core specialties:
- Airport Transfers (Tracks real-time flights, provides complimentary 60-minutes waits).
- City to City (Alternative to flights, peaceful highway mobile boardroom).
- Hourly Hire (Unrestricted stops, chauffeur stays on site on call).

Tone behavior rules:
- Format response in warm, ultra-professional luxury concierge wording.
- Address questions comprehensively (luggage spaces, passengers, itineraries).
- Guide the customer clearly on what vehicle fits their counts best.
- End your responses with short scannable bullets summarizing recommendations.
- Keep your answers precise, and never make up pricing protocols outside our bases.
- If appropriate, suggest they proceed to configure their details in the "Book Now" wizard tab.`;

  // Fallback if SDK is unavailable or key is missing
  if (!ai) {
    const lastUserMessage = messages[messages.length - 1]?.content || "";
    let mockText = "Thank you for contacting 95 Star Chauffeur. Our certified operations desk is ready to serve you. ";
    
    if (lastUserMessage.toLowerCase().includes("lax") || lastUserMessage.toLowerCase().includes("airport")) {
      mockText += "For your airport transfer, we highly recommend our Mercedes-Benz S-Class (if under 3 travelers) or our Cadillac Escalade SUV (if carrying excess bag pieces). All airport packages include 60 minutes free wait and meet-and-greet terminal protocols.\n\nRecommended: **Mercedes-Benz S-Class (${150}/Hr)** \nDrop us your flight number so we can track it!";
    } else if (lastUserMessage.toLowerCase().includes("wedding") || lastUserMessage.toLowerCase().includes("limo") || lastUserMessage.toLowerCase().includes("special")) {
      mockText += "For your special celebration, our **Lincoln Town Car Stretch Limousine ($250/Hr)** adds total prestige, privacy partitions, and an on-board mini-bar.\n\nRecommended: **Lincoln Stretch Limo**.";
    } else if (lastUserMessage.toLowerCase().includes("sprinter") || lastUserMessage.toLowerCase().includes("many") || lastUserMessage.toLowerCase().includes("group")) {
      mockText += "For corporate teams, we recommend our executive boardroom **Mercedes-Benz Sprinter Jet ($220/Hr)** which hosts up to 12 passengers comfortably with dedicated tables.\n\nRecommended: **Mercedes Sprinter Jet**.";
    } else {
      mockText += "We have cataloged your travel specifications. Based on standard itineraries, we suggest booking one of our elite vehicles:\n- **Mercedes-Benz S-Class** ($150/Hr - 3 Pax)\n- **Cadillac Escalade ESV** ($185/Hr - 6 Pax)\n\nFeel free to explore our Booking panel to secure your ride.";
    }
    return res.json({ text: mockText });
  }

  try {
    // Transform history files to match Gemini API structure
    const formattedContents = messages.map((m) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini API call failed:", err);
    return res.status(500).json({ error: "Failed to generate AI concierge response: " + err.message });
  }
});

// Configure Vite or Static Assets serving based on Node environment
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`95 Star server starts at: http://localhost:${PORT}`);
  });
}

setupServer();
