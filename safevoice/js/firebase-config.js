// SafeVoice - Firebase Configuration
// Import this module in your HTML files using ES Module syntax

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";

// ─── Firebase App Config ───────────────────────────────────────────────────
const firebaseConfig = {
  apiKey: "AIzaSyAOHOAqTqskjcD4t95x23t4Pe4TnFLsDhY",
  authDomain: "safevoice-aditi.firebaseapp.com",
  projectId: "safevoice-aditi",
  storageBucket: "safevoice-aditi.firebasestorage.app",
  messagingSenderId: "597489839954",
  appId: "1:597489839954:web:0c0e954664e6f51d4e948b",
  measurementId: "G-6Z6KT59M3B"
};


// ─── Initialize ────────────────────────────────────────────────────────────
const app       = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ─── Service Exports ───────────────────────────────────────────────────────
export const auth            = getAuth(app);
export const db              = getFirestore(app);
export const storage         = getStorage(app);
export const googleProvider  = new GoogleAuthProvider();
export default app;

// ─── Groq AI Config ────────────────────────────────────────────────────────
export const GROQ_API_KEY   = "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";
export const GROQ_MODEL     = "llama-3.3-70b-versatile";
export const GROQ_ENDPOINT  = "https://api.groq.com/openai/v1/chat/completions";

// ─── Helper: Groq AI Call ──────────────────────────────────────────────────
export async function callGroq(messages, maxTokens = 500) {
  const res = await fetch(GROQ_ENDPOINT, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${GROQ_API_KEY}`,
      "Content-Type":  "application/json"
    },
    body: JSON.stringify({
      model:      GROQ_MODEL,
      max_tokens: maxTokens,
      messages
    })
  });
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

// ─── App Constants ─────────────────────────────────────────────────────────
export const APP_NAME          = "SafeVoice";
export const DEFAULT_WALLET    = 500;       // ₹ given on signup
export const PLATFORM_CUT_PCT  = 0.20;      // 20% platform fee
export const EXPERT_PAYOUT_PCT = 0.80;      // 80% to expert

// ─── Expert Categories ─────────────────────────────────────────────────────
export const CATEGORIES = [
  { id: "relationship",  label: "Relationship",  emoji: "💔" },
  { id: "mental_health", label: "Mental Health",  emoji: "🧠" },
  { id: "legal",         label: "Legal",          emoji: "⚖️" },
  { id: "financial",     label: "Financial",      emoji: "💰" },
  { id: "family",        label: "Family",         emoji: "👨‍👩‍👧" },
  { id: "career",        label: "Career",         emoji: "💼" },
  { id: "health",        label: "Health",         emoji: "🏥" },
  { id: "life_coach",    label: "Life Coach",     emoji: "🌱" }
];