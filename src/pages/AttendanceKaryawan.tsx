import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Camera, MapPin, CheckCircle2, Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function AttendanceKaryawan() {
  const { user } = useAuth();
  const [hasCheckedIn, setHasCheckedIn] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCheckIn = () => {
    setLoading(true);
    setTimeout(() => {
      setHasCheckedIn(true);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header>
        <h2 className="text-3xl font-black mb-2">Absensi Mandiri</h2>
        <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Karyawan & Staff • SMK Prima Unggul</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl flex flex-col items-center text-center">
          {!hasCheckedIn ? (
            <>
              <div className="w-32 h-32 bg-slate-50 border-4 border-dashed border-slate-200 rounded-full flex items-center justify-center mb-8">
                <Camera size={40} className="text-slate-300" />
              </div>
              <h3 className="text-xl font-bold mb-2">Presensi Hari Ini</h3>
              <p className="text-slate-400 text-sm font-medium mb-8 leading-relaxed">
                Silakan lakukan selfie dan pastikan lokasi Anda aktif untuk melakukan presensi.
              </p>
              
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-10 bg-red-50 px-4 py-2 rounded-full">
                <MapPin size={14} />
                Tangerang Selatan, ID
              </div>

              <button 
                onClick={handleCheckIn}
                disabled={loading}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-red-200 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
              >
                {loading ? "Menandai Lokasi..." : "Klik untuk Absen Hadir"}
              </button>
            </>
          ) : (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-10"
            >
              <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-2xl font-black text-emerald-600 mb-2">Berhasil Absen!</h3>
              <p className="text-slate-500 font-medium">Jam Masuk: {new Date().toLocaleTimeString('id-ID')}</p>
              <button 
                onClick={() => setHasCheckedIn(false)}
                className="mt-8 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-primary transition-colors"
              >
                Absen Ulang (Debug Only)
              </button>
            </motion.div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h4 className="font-bold text-lg mb-6">Riwayat 7 Hari Terakhir</h4>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div>
                    <p className="font-bold text-sm">2{i} April 2026</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Hadir • 07:12 WIB</p>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
