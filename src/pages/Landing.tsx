import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Clock, Users, ArrowRight } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-8 h-8 text-primary" />
          <span className="text-xl font-extrabold tracking-tight">SMK PRIMA UNGGUL</span>
        </div>
        <Link to="/login" className="px-6 py-2 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark transition-colors">
          Login Portal
        </Link>
      </nav>

      {/* Hero */}
      <header className="px-6 py-20 lg:py-32 max-w-7xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl lg:text-7xl font-black mb-6 leading-tight"
        >
          Unggul dalam <span className="text-primary italic">Prestasi</span> & <br />
          Mandiri dalam <span className="text-primary italic">Karya</span>
        </motion.h1>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium">
          SMK Prima Unggul Tangerang Selatan hadir untuk mencetak generasi profesional di dunia industri kreatif dan bisnis digital.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/login" className="px-8 py-4 rounded-xl bg-primary text-white font-bold text-lg flex items-center gap-2 shadow-xl shadow-red-200 hover:scale-105 transition-transform">
            Mulai Belajar <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </header>

      {/* Jurusan Section */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold mb-4">Pilihan Jurusan Unggulan</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { code: 'TKJ', name: 'Teknik Komputer & Jaringan', icon: <Clock className="text-blue-500" /> },
              { code: 'DKV', name: 'Desain Komunikasi Visual', icon: <BookOpen className="text-purple-500" /> },
              { code: 'AK', name: 'Akuntansi & Keuangan', icon: <Users className="text-emerald-500" /> },
              { code: 'BC', name: 'Broadcasting & Film', icon: <Clock className="text-red-500" /> },
              { code: 'MPLB', name: 'Manajemen Perkantoran', icon: <Users className="text-amber-500" /> },
              { code: 'BD', name: 'Bisnis Digital', icon: <BookOpen className="text-indigo-500" /> },
            ].map((j, i) => (
              <motion.div 
                key={j.code}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-primary transition-colors group shadow-sm"
              >
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-50 transition-colors">
                  {j.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{j.code}</h3>
                <p className="text-slate-500 font-medium">{j.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-slate-100 text-center">
        <p className="text-slate-400 text-sm font-medium">© 2026 SMK Prima Unggul • Kota Tangerang Selatan</p>
      </footer>
    </div>
  );
}
