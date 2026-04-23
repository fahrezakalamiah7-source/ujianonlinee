import { useState } from 'react';
import { Search, UserCheck, UserX, Clock, ChevronDown, CheckCircle, Users } from 'lucide-react';

const DUMMY_SISWA = [
  { id: '1', nis: '10001', name: 'Ahmad Rafli', class: 'XII TKJ 1' },
  { id: '2', nis: '10002', name: 'Siti Nurhaliza', class: 'XII TKJ 1' },
  { id: '3', nis: '10003', name: 'Bambang Sudarsono', class: 'XII TKJ 1' },
  { id: '4', nis: '10004', name: 'Dewi Sartika', class: 'XII TKJ 1' },
  { id: '5', nis: '10005', name: 'Eko Prasetyo', class: 'XII TKJ 1' },
  { id: '6', nis: '10006', name: 'Farhan Azim', class: 'XII TKJ 2' },
  { id: '7', nis: '10007', name: 'Gita Savitri', class: 'XII TKJ 2' },
];

export default function AttendanceSiswa() {
  const [selectedClass, setSelectedClass] = useState('XII TKJ 1');
  const [attendance, setAttendance] = useState<Record<string, 'hadir' | 'izin' | 'alfa'>>({});
  const [saved, setSaved] = useState(false);

  const students = DUMMY_SISWA.filter(s => s.class === selectedClass);

  const mark = (id: string, status: 'hadir' | 'izin' | 'alfa') => {
    setAttendance(prev => ({ ...prev, [id]: status }));
    setSaved(false);
  };

  const saveBatch = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black mb-2">Absensi Siswa</h2>
          <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Pilih kelas dan tandai kehadiran</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="pl-6 pr-12 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm appearance-none outline-none focus:border-primary transition-all"
            >
              <option>XII TKJ 1</option>
              <option>XII TKJ 2</option>
              <option>XII DKV 1</option>
              <option>XII AK 1</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
          </div>
          <button 
            onClick={saveBatch}
            className="px-8 py-3 bg-primary text-white rounded-2xl font-black text-sm shadow-lg shadow-red-50 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
          >
            {saved ? <CheckCircle size={18} /> : null}
            {saved ? "Berhasil Simpan" : "Simpan Absensi"}
          </button>
        </div>
      </header>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
            <Users size={14} /> {students.length} Siswa Terdaftar
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hadir</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Izin</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Alfa</span>
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-50">
          {students.map((student) => (
            <div key={student.id} className="flex items-center justify-between p-6 hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center font-black text-slate-400 group-hover:bg-white group-hover:text-primary transition-all">
                  {student.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-base">{student.name}</h4>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{student.nis}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => mark(student.id, 'hadir')}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    attendance[student.id] === 'hadir' 
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-100' 
                      : 'bg-slate-50 text-slate-400 hover:bg-emerald-50 hover:text-emerald-500'
                  }`}
                >
                  Hadir
                </button>
                <button 
                  onClick={() => mark(student.id, 'izin')}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    attendance[student.id] === 'izin' 
                      ? 'bg-amber-500 text-white shadow-lg shadow-amber-100' 
                      : 'bg-slate-50 text-slate-400 hover:bg-amber-50 hover:text-amber-500'
                  }`}
                >
                  Izin
                </button>
                <button 
                  onClick={() => mark(student.id, 'alfa')}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    attendance[student.id] === 'alfa' 
                      ? 'bg-red-500 text-white shadow-lg shadow-red-100' 
                      : 'bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500'
                  }`}
                >
                  Alfa
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
