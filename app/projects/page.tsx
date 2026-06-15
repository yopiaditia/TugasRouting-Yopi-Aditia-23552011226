"use client";
import { useState } from "react";

interface Project {
  title: string;
  desc: string;
  tag: "Keamanan" | "Web" | "Mobile";
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<"Semua" | "Keamanan" | "Web" | "Mobile">("Semua");

  const projectsData: Project[] = [
    { title: "Audit Jaringan RSUD Majalaya", desc: "Pengujian penetrasi infrastruktur PPTP VPN dan analisis celah keamanan sistem menggunakan metode Blackbox.", tag: "Keamanan" },
    { title: "Aplikasi Mobile myResto", desc: "Aplikasi manajemen pesanan dan menu restoran berbasis lintas platform yang dibangun menggunakan Flutter.", tag: "Mobile" },
    { title: "Pemantauan Jaringan LibreNMS", desc: "Implementasi dasbor pemantauan kinerja jaringan berskala besar menggunakan metode Pemantauan Berbasis Ambang Batas.", tag: "Web" },
    { title: "Penganalisis Web Cache Deception", desc: "Riset dan pembuatan skrip otomatisasi pendeteksi kerentanan Web Cache Deception pada server berbasis cache.", tag: "Keamanan" },
  ];

  const filteredProjects = filter === "Semua" ? projectsData : projectsData.filter(p => p.tag === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Proyek Unggulan</h2>
          <p className="text-slate-400 text-sm mt-1">Kumpulan portofolio pengembangan aplikasi dan riset keamanan teknologi.</p>
        </div>
        
        {/* Tombol Filter */}
        <div className="flex gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 w-full md:w-auto overflow-x-auto">
          {(["Semua", "Keamanan", "Web", "Mobile"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                filter === cat ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Proyek */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => (
          <div key={idx} className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl hover:border-slate-700 hover:bg-slate-900/70 transition-all flex flex-col justify-between animate-scaleUp">
            <div>
              <span className={`text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full ${
                project.tag === 'Keamanan' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                project.tag === 'Web' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                'bg-purple-500/10 text-purple-400 border border-purple-500/20'
              }`}>
                {project.tag}
              </span>
              <h3 className="text-xl font-bold text-white mt-4 mb-2">{project.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{project.desc}</p>
            </div>
            <button className="mt-6 text-xs text-emerald-400 font-medium hover:text-emerald-300 flex items-center gap-1 self-start group">
              Lihat studi kasus <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}