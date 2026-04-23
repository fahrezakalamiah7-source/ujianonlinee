import { useAuth } from '../../context/AuthContext';
import { motion } from 'motion/react';
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  Activity,
  ArrowUpRight
} from 'lucide-react';

export default function Home() {
  const { user } = useAuth();
  const date = new Date();
  const formattedDate = date.toLocaleDateString('id-ID', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const stats = [
    { label: 'Total Siswa', value: '840', color: 'bg-blue-500', icon: <Users className="text-white" /> },
    { label: 'Mapel Aktif', value: '18', color: 'bg-purple-500', icon: <BookOpen className="text-white" /> },
    { label: 'Rata-rata Nilai', value: '78.5', color: 'bg-emerald-500', icon: <Activity className="text-white" /> },
    { label: 'Absensi Hari Ini', value: '96%', color: 'bg-red-500', icon: <GraduationCap className="text-white" /> },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-black mb-2">Halo, {user?.name}! 👋</h1>
        <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">{formattedDate} • Tangerang Selatan</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm"
          >
            <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest leading-none mb-2">{stat.label}</p>
            <h3 className="text-2xl font-black">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-black text-xl">Informasi Terkini</h2>
            <button className="text-primary font-bold text-sm flex items-center gap-1">
              Lihat Semua <ArrowUpRight size={16} />
            </button>
          </div>
          
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <p className="font-bold text-sm mb-1">Pengumuman Pelaksanaan Ujian Akhir Semester Genap</p>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Posted 2 hours ago • Kurikulum</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary text-white rounded-[2.5rem] p-8 shadow-xl shadow-red-100">
          <h2 className="font-black text-xl mb-6">Jadwal Hari Ini</h2>
          <div className="space-y-6">
            {[
              { time: '07:30 - 09:00', subject: 'Matematika Terapan', teacher: 'Ibu Siti Aminah' },
              { time: '09:15 - 10:45', subject: 'Dasar Desain Grafis', teacher: 'Bp. Rahmat Hidayat' },
              { time: '11:00 - 12:30', subject: 'Kewirausahaan', teacher: 'Ibu Diana' },
            ].map((j, i) => (
              <div key={i} className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">{j.time}</p>
                <p className="font-bold text-base leading-tight mb-1">{j.subject}</p>
                <p className="text-xs font-medium opacity-80">{j.teacher}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
