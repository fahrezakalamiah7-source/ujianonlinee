import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, User, Lock, ArrowRight, Building2 } from 'lucide-react';

export default function Login() {
  const [role, setRole] = useState<'siswa' | 'guru'>('siswa');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [jurusan, setJurusan] = useState('TKJ');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulating API call
    setTimeout(() => {
      let finalRole: 'admin' | 'guru' | 'siswa' = role;
      if (role === 'guru' && username.toLowerCase() === 'admin') {
        finalRole = 'admin';
      }
      
      login({
        id: Math.random().toString(36).substr(2, 9),
        username,
        role: finalRole,
        name: username.charAt(0).toUpperCase() + username.slice(1),
        jurusan: role === 'siswa' ? jurusan : undefined
      });
      navigate('/app');
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <GraduationCap className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-3xl font-black tracking-tight mb-2 uppercase">Portal SMK Prima Unggul</h1>
          <p className="text-slate-500 font-medium">Silakan masuk ke akun Anda</p>
        </div>

        <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100">
          {/* Role Switcher */}
          <div className="flex bg-slate-100 p-1 rounded-2xl mb-8">
            <button 
              onClick={() => setRole('siswa')}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${role === 'siswa' ? 'bg-white shadow-sm' : 'text-slate-500'}`}
            >
              Siswa (NISN)
            </button>
            <button 
              onClick={() => setRole('guru')}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${role === 'guru' ? 'bg-white shadow-sm' : 'text-slate-500'}`}
            >
              Guru / Staff
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-slate-400 ml-1 tracking-widest leading-none">
                {role === 'siswa' ? 'NISN / Username' : 'Username'}
              </label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={role === 'siswa' ? "Masukkan NISN" : "Username Guru"}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-primary transition-all outline-none font-medium"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-slate-400 ml-1 tracking-widest">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-primary transition-all outline-none font-medium"
                  required
                />
              </div>
            </div>

            {role === 'siswa' && (
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-slate-400 ml-1 tracking-widest">Jurusan</label>
                <div className="relative group">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                  <select 
                    value={jurusan}
                    onChange={(e) => setJurusan(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-primary transition-all outline-none font-medium appearance-none"
                  >
                    <option value="TKJ">TKJ (Komputer)</option>
                    <option value="DKV">DKV (Visual)</option>
                    <option value="AK">AK (Akuntansi)</option>
                    <option value="BC">BC (Broadcasting)</option>
                    <option value="MPLB">MPLB (Perkantoran)</option>
                    <option value="BD">BD (Bisnis Digital)</option>
                  </select>
                </div>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-red-200 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
            >
              {loading ? "Memproses..." : "Masuk ke Dashboard"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
        
        <p className="text-center mt-8 text-slate-400 font-medium text-sm">
          SMK Prima Unggul — Tangerang Selatan
        </p>
      </div>
    </div>
  );
}
