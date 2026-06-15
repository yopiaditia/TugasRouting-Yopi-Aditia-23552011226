"use client";
import { useState } from "react";

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="text-center max-w-3xl space-y-6">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
          Smarter Solutions for{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Future Technology
          </span>
        </h1>
        <p className="text-lg text-slate-400 max-w-xl mx-auto">
          Membangun infrastruktur digital yang aman, performa tinggi, dan skalabel untuk kebutuhan modern Anda.
        </p>
        
        <div className="pt-4">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-300 transform"
          >
            Get Started Now
          </button>
        </div>
      </div>

      {/* MODAL INTERAKTIF */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsModalOpen(false)}
          ></div>
          
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-md w-full relative z-10 shadow-2xl animate-scaleUp">
            <h3 className="text-2xl font-bold text-white mb-2">🚀 Selamat Datang!</h3>
            <p className="text-slate-400 mb-6">
              Terima kasih telah tertarik. Ini adalah contoh modal interaktif yang di-trigger menggunakan <code className="text-emerald-400 bg-slate-800 px-1 py-0.5 rounded">useState</code> di Next.js.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => alert("Action Confirmed!")}
                className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors"
              >
                Explore More
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}