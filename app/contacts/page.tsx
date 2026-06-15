"use client";
import { useState, FormEvent } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulasi pengiriman data ke API (1.5 detik)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "" }); // Reset form
    }, 1500);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-16 animate-fadeIn">
      <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-2xl shadow-xl backdrop-blur-md">
        <h2 className="text-2xl font-bold text-white mb-1">Hubungi Kami</h2>
        <p className="text-sm text-slate-400 mb-6">Punya pertanyaan atau rencana proyek? Mari berdiskusi.</p>

        {isSuccess ? (
          <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-center animate-scaleUp">
            <span className="text-3xl block mb-2">📬</span>
            <p className="font-semibold text-white">Pesan Berhasil Dikirim!</p>
            <p className="text-xs text-slate-400 mt-1 mb-4">Terima kasih, kami akan segera merespons melalui email Anda.</p>
            <button 
              onClick={() => setIsSuccess(false)} 
              className="text-xs bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Kirim Pesan Baru
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Nama Lengkap</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="Masukkan nama Anda"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Alamat Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="nama@email.com"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Pesan Anda</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                placeholder="Tulis detail pesan atau tawaran kolaborasi di sini..."
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:opacity-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2 text-sm shadow-lg shadow-emerald-500/10"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Memproses...
                </>
              ) : (
                "Kirim Pesan Sekarang"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}