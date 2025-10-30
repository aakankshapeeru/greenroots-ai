"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const quickPrompts = [
  "I want to start a balcony garden",
  "Give me 3 easy eco habits",
  "I have no soil, what can I grow?",
  "School project on sustainability",
];

export default function Home() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAsk() {
    if (!message.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/green-llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      setReply(data.reply);
    } catch (err) {
      setReply("🌧️ I couldn't reach the green brain. Try again!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-100 via-white to-emerald-200 relative overflow-hidden">
      {/* floating blobs */}
      <motion.div
        className="pointer-events-none absolute -top-16 -left-10 h-72 w-72 rounded-full bg-emerald-200 opacity-50 blur-3xl"
        animate={{ y: [0, 25, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute top-40 right-0 h-80 w-80 rounded-full bg-green-200 opacity-40 blur-3xl"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-16">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🌳</span>
          <span className="text-lg font-bold text-emerald-800">GreenRoots AI</span>
        </div>
        <button className="hidden rounded-full bg-emerald-600 px-4 py-2 text-sm text-white shadow-md transition hover:bg-emerald-700 md:block">
          Start a green quest
        </button>
      </nav>

      {/* hero */}
      <main className="relative z-10 grid items-center gap-10 px-6 pb-16 pt-4 md:grid-cols-2 md:px-16">
        {/* left content */}
        <div>
          <motion.h1
            className="text-4xl font-extrabold leading-tight text-emerald-900 md:text-5xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            AI for youth to
            <span className="text-emerald-500"> grow 🌱</span> & live greener.
          </motion.h1>
          <p className="mt-4 max-w-lg text-emerald-900/80">
            Tell me your space (balcony, dorm, backyard) + what you want.
            I’ll give 3 steps + 1 fun eco quest for today.
          </p>

          {/* prompt box */}
          <div className="mt-6 max-w-xl rounded-2xl bg-white/80 p-4 shadow-lg backdrop-blur-md">
            <label className="text-sm font-semibold text-emerald-800">
              What do you want to do today?
            </label>
            <div className="mt-3 flex gap-2">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                type="text"
                placeholder="ex: grow something with very little water"
                className="flex-1 rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2 text-sm text-emerald-950 outline-none ring-emerald-300 focus:ring-2"
              />
              <button
                onClick={handleAsk}
                className="rounded-xl bg-emerald-500 px-4 py-2 text-sm text-white transition hover:bg-emerald-600"
              >
                {loading ? "Thinking..." : "Ask AI"}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => setMessage(p)}
                  className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-800 transition hover:bg-emerald-200"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* response */}
          {reply && (
            <motion.div
              className="mt-5 rounded-2xl border border-emerald-50 bg-white/90 p-4 text-sm text-emerald-900 shadow-md whitespace-pre-line"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {reply}
            </motion.div>
          )}
        </div>

        {/* right: animated tree */}
        <div className="relative flex h-[380px] items-end justify-center md:h-[460px]">
          {/* ground */}
          <div className="absolute bottom-0 h-40 w-full rounded-t-full bg-gradient-to-t from-emerald-400/80 to-transparent blur-[2px]" />

          {/* tree trunk */}
          <motion.div
            className="z-10 h-40 w-10 rounded-t-3xl bg-amber-900/90"
            initial={{ height: 0 }}
            animate={{ height: 160 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />

          {/* leaves / canopy */}
          <motion.div
            className="absolute bottom-28 h-52 w-52 rounded-full bg-emerald-500 shadow-lg"
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7, ease: "backOut" }}
          />

          {/* floating leaves */}
          <motion.div
            className="absolute -top-4 right-10 text-3xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🍃
          </motion.div>
          <motion.div
            className="absolute left-8 top-6 text-2xl"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            🍃
          </motion.div>

          {/* side quest card */}
          <motion.div
            className="absolute -right-4 top-10 w-48 rounded-2xl bg-white/90 p-3 text-xs text-emerald-900 shadow-md"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="mb-1 font-semibold">Today’s Eco Quest 🌎</p>
            <p>Use leftover water from washing veggies to water your plants.</p>
          </motion.div>
        </div>
      </main>

      {/* footer-ish cards */}
      <section className="grid gap-6 px-6 pb-10 md:grid-cols-3 md:px-16">
        {[
          {
            title: "Sustainability tips",
            desc: "LLM gives local, low-cost ideas.",
            emoji: "💡",
          },
          {
            title: "Youth friendly",
            desc: "Small missions, badges, streaks.",
            emoji: "🪴",
          },
          {
            title: "Grow anywhere",
            desc: "Balcony, window, dorm… we adapt.",
            emoji: "🏡",
          },
        ].map((c) => (
          <div
            key={c.title}
            className="rounded-2xl border border-emerald-50 bg-white/70 p-4 shadow-sm"
          >
            <p className="text-2xl">{c.emoji}</p>
            <p className="mt-2 font-semibold text-emerald-900">{c.title}</p>
            <p className="mt-1 text-sm text-emerald-900/70">{c.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
