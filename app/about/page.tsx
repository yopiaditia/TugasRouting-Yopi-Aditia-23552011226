"use client";
import { useState } from "react";

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("skills");

  const tabContent: Record<string, React.ReactNode> = {
    skills: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-emerald-500/50 transition-colors">
          <span className="text-emerald-400 font-bold block mb-1">🛡️ Keamanan Siber</span>
          <p className="text-sm text-slate-400">Pengujian penetrasi (Blackbox), penilaian kerentanan, dan pengamanan jaringan.</p>
        </div>
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-emerald-500/50 transition-colors">
          <span className="text-emerald-400 font-bold block mb-1">💻 Pengembangan Web</span>
          <p className="text-sm text-slate-400">Membangun aplikasi web berperforma tinggi menggunakan Next.js, React, dan Tailwind CSS.</p>
        </div>
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-emerald-500/50 transition-colors">
          <span className="text-emerald-400 font-bold block mb-1">📱 Pengembangan Mobile</span>
          <p className="text-sm text-slate-400">Pengembangan aplikasi Android & iOS lintas platform menggunakan Flutter Framework.</p>
        </div>
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-emerald-500/50 transition-colors">
          <span className="text-emerald-400 font-bold block mb-1">⚙️ Infrastruktur IT</span>
          <p className="text-sm text-slate-400">Virtualisasi, manajemen server, dan pemantauan jaringan berbasis ambang batas (threshold).</p>
        </div>
      </div>
    ),
    experience: (
      <div className="space-y-4 animate-fadeIn">
        <div className="border-l-2 border-emerald-500 pl-4 py-2 bg-slate-900/40 rounded-r-xl pr-4">
          <div className="flex justify-between items-start flex-wrap gap-2">
            <h4 className="font-bold text-white">Spesialis Divisi IT</h4>
            <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded">Kontrak</span>
          </div>
          <p className="text-sm text-slate-400 mt-1">PT Sempurnaindah Multinusantara (Simnu)</p>
        </div>
        <div className="border-l-2 border-cyan-500 pl-4 py-2 bg-slate-900/40 rounded-r-xl pr-4">
          <div className="flex justify-between items-start flex-wrap gap-2">
            <h4 className="font-bold text-white">Auditor Keamanan Jaringan</h4>
            <span className="text-xs bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded">Lepas / Freelance</span>
          </div>
          <p className="text-sm text-slate-400 mt-1">Melakukan audit sistem dan analisis keamanan jaringan (Metode Blackbox).</p>
        </div>
      </div>
    ),
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 animate-fadeIn">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          Tentang Keahlian Kami
        </h2>
        <p className="text-slate-400 text-sm">
          Fokus pada rekayasa perangkat lunak, optimalisasi infrastruktur jaringan, serta pengujian penetrasi keamanan sistem digital.
        </p>
      </div>
      
      {/* Navigasi Tab */}
      <div className="flex justify-center space-x-4 mb-8 bg-slate-900/60 p-1.5 rounded-xl max-w-xs mx-auto border border-slate-800">
        <button
          onClick={() => setActiveTab("skills")}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === "skills" ? "bg-emerald-500 text-white shadow-md" : "text-slate-400 hover:text-white"
          }`}
        >
          Keahlian Utama
        </button>
        <button
          onClick={() => setActiveTab("experience")}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === "experience" ? "bg-emerald-500 text-white shadow-md" : "text-slate-400 hover:text-white"
          }`}
        >
          Pengalaman
        </button>
      </div>

      {/* Wadah Konten Tab */}
      <div className="min-h-[250px] bg-slate-950/40 p-2 rounded-2xl">
        {tabContent[activeTab]}
      </div>
    </div>
  );
}