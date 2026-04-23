import { useState } from 'react';
import { UserSearch, Filter, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

const DUMMY_DATA = [
  { nis: '10001', name: 'Ahmad Rafli', class: 'XII TKJ 1', phone: '081234567890', address: 'Pamulang, Tangsel' },
  { nis: '10002', name: 'Siti Nurhaliza', class: 'XII TKJ 1', phone: '082345678901', address: 'Ciputat, Tangsel' },
  { nis: '10003', name: 'Bambang Sudarsono', class: 'XII TKJ 1', phone: '083456789012', address: 'Serpong, Tangsel' },
  { nis: '10004', name: 'Dewi Sartika', class: 'XII TKJ 1', phone: '084567890123', address: 'Bintaro, Tangsel' },
];

export default function DataSiswa() {
  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <header className="flex items-center justify-between font-sans">
        <div>
          <h2 className="text-3xl font-black mb-2 italic">Data Master Siswa</h2>
          <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Database Elektronik • SMK Prima Unggul</p>
        </div>
        
        <button className="px-8 py-4 bg-primary text-white rounded-2xl font-black text-sm shadow-xl shadow-red-50 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
          <Plus size={20} /> Tambah Data Siswa
        </button>
      </header>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex flex-wrap items-center justify-between gap-6">
          <div className="relative flex-1 min-w-[300px] group">
            <UserSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Cari siswa (nama atau NIS)..."
              className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-primary transition-all outline-none font-bold text-sm"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-4 bg-slate-100 text-slate-500 rounded-2xl hover:bg-slate-200 transition-colors">
              <Filter size={20} />
            </button>
            <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-2xl">
              <button className="px-4 py-3 bg-white shadow-sm rounded-xl text-[10px] font-black uppercase tracking-widest text-primary">Grid</button>
              <button className="px-4 py-3 bg-transparent rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400">List</button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50/30">
              <tr>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Nama Lengkap</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">NIS</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Kelas</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Alamat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {DUMMY_DATA.map((s, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                  <td className="px-8 py-6 font-bold text-sm group-hover:text-primary transition-colors">{s.name}</td>
                  <td className="px-8 py-6 font-black text-xs text-slate-400 tabular-nums">{s.nis}</td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-widest">{s.class}</span>
                  </td>
                  <td className="px-8 py-6 text-xs font-medium text-slate-500">{s.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-8 border-t border-slate-50 flex items-center justify-between">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Menampilkan 4 dari 840 siswa</p>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 cursor-not-allowed">
              <ChevronLeft size={18} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary text-white font-black text-sm">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-slate-100">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-slate-100">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
