import { useState } from 'react';
import { BarChart3, PieChart, TrendingUp, Calendar, Download } from 'lucide-react';

export default function RekapAbsensi() {
  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black mb-2">Rekapitulasi Absensi</h2>
          <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Laporan Bulanan • SMK Prima Unggul</p>
        </div>
        
        <button className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black text-sm flex items-center gap-2 hover:bg-slate-50 transition-all">
          <Download size={18} /> Export PDF/Excel
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-emerald-500 text-white p-8 rounded-[2.5rem] shadow-xl shadow-emerald-50">
          <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">Rata-rata Kehadiran</p>
          <h3 className="text-4xl font-black mb-4">94.2%</h3>
          <div className="flex items-center gap-2 text-[10px] font-bold">
            <TrendingUp size={14} /> +2.4% dari bulan lalu
          </div>
        </div>

        <div className="md:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-around">
          <div className="text-center">
            <p className="text-3xl font-black text-emerald-500">812</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">Hadir</p>
          </div>
          <div className="w-[1px] h-12 bg-slate-100"></div>
          <div className="text-center">
            <p className="text-3xl font-black text-amber-500">18</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">Izin</p>
          </div>
          <div className="w-[1px] h-12 bg-slate-100"></div>
          <div className="text-center">
            <p className="text-3xl font-black text-indigo-500">4</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">Sakit</p>
          </div>
          <div className="w-[1px] h-12 bg-slate-100"></div>
          <div className="text-center">
            <p className="text-3xl font-black text-red-500">6</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">Alfa</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30 font-black text-sm uppercase tracking-widest">
          Detail Kehadiran per Kelas
        </div>
        <div className="divide-y divide-slate-50">
          {[
            { class: 'XII TKJ 1', count: 32, rate: '98%' },
            { class: 'XII TKJ 2', count: 30, rate: '96%' },
            { class: 'XII DKV 1', count: 35, rate: '92%' },
            { class: 'XII AK 1', count: 28, rate: '95%' },
            { class: 'XI BC 1', count: 34, rate: '89%' },
          ].map((item, i) => (
            <div key={i} className="px-8 py-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div>
                <p className="font-bold text-base mb-1">{item.class}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.count} Siswa Aktif</p>
              </div>
              <div className="flex items-center gap-8">
                <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden hidden md:block">
                  <div className="h-full bg-primary" style={{ width: item.rate }}></div>
                </div>
                <p className="font-black text-lg text-primary">{item.rate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
