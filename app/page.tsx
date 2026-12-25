
"use client";

import { useState } from "react";

export default function Home() {
  const [language, setLanguage] = useState<"HU" | "EN">("HU");
  const [video, setVideo] = useState<File | null>(null);

  const hu = language === "HU";

  return (
    <main className="min-h-screen bg-[#08060e] text-white px-5 py-8">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-16">
          <div>
            <h1 className="text-2xl font-black tracking-wider">
              AIM<span className="text-purple-500">GOD</span>
            </h1>
            <p className="text-xs text-gray-500 tracking-[0.3em]">
              AI STUDIO
            </p>
          </div>

          <button
            onClick={() =>
              setLanguage(language === "HU" ? "EN" : "HU")
            }
            className="border border-purple-500/40 rounded-xl px-4 py-2 text-sm"
          >
            {language === "HU" ? "🇬🇧 EN" : "🇭🇺 HU"}
          </button>
        </header>

        <section className="text-center mb-12">
          <p className="text-purple-400 font-semibold text-sm mb-4">
            NEXT GENERATION VIDEO EDITING
          </p>

          <h2 className="text-4xl md:text-6xl font-black mb-5">
            {hu ? "A TE JÁTÉKOD." : "YOUR GAME."}
            <br />
            <span className="text-purple-500">
              {hu ? "A MI AI-NK." : "OUR AI."}
            </span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto">
            {hu
              ? "Alakítsd át PUBG Mobile játékmeneted látványos videókká."
              : "Turn your PUBG Mobile gameplay into stunning videos."}
          </p>
        </section>

        <section className="bg-[#15101f] border border-purple-500/30 rounded-3xl p-6 md:p-10 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-2">
            {hu ? "Videó feltöltése" : "Upload video"}
          </h3>

          <p className="text-gray-400 text-sm mb-7">
            {hu
              ? "Válaszd ki a PUBG Mobile játékmenetedet."
              : "Choose your PUBG Mobile gameplay."}
          </p>

          <label className="flex flex-col items-center justify-center border-2 border-dashed border-purple-500/40 rounded-2xl p-10 cursor-pointer hover:bg-purple-500/10 transition">
            <span className="text-5xl mb-4">🎬</span>
            <span className="font-semibold">
              {hu ? "Videó kiválasztása" : "Select video"}
            </span>
            <span className="text-xs text-gray-500 mt-2">
              MP4, MOV
            </span>

            <input
              type="file"
              accept="video/mp4,video/quicktime"
              className="hidden"
              onChange={(e) =>
                setVideo(e.target.files?.[0] || null)
              }
            />
          </label>

          {video && (
            <p className="text-purple-300 text-sm mt-4 break-all">
              ✓ {video.name}
            </p>
          )}

          <button
            disabled={!video}
            className="w-full mt-6 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl py-4 font-bold transition"
          >
            {hu ? "AI VÁGÁS INDÍTÁSA" : "START AI EDITING"}
          </button>

          <p className="text-xs text-gray-500 text-center mt-4">
            {hu
              ? "Az AI-vágás feldolgozó rendszere hamarosan érkezik."
              : "The AI editing engine is coming soon."}
          </p>
        </section>

        <section className="grid md:grid-cols-3 gap-4 mt-12">
          {[
            ["🎯", hu ? "Kill felismerés" : "Kill detection"],
            ["⚡", hu ? "Automatikus vágás" : "Automatic editing"],
            ["🎥", hu ? "YouTube export" : "YouTube export"],
          ].map(([icon, title]) => (
            <div
              key={title}
              className="bg-[#15101f] border border-white/10 rounded-2xl p-6 text-center"
            >
              <div className="text-3xl mb-3">{icon}</div>
              <h4 className="font-bold">{title}</h4>
            </div>
          ))}
        </section>

        <footer className="text-center text-gray-600 text-xs mt-16">
          AIMGOD AI STUDIO © 2026
        </footer>
      </div>
    </main>
  );
}

