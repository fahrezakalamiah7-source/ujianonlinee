import React from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  BarChart3, 
  CalendarCheck, 
  Users, 
  FileText, 
  Settings, 
  LogOut, 
  GraduationCap,
  LayoutDashboard,
  ClipboardList
} from 'lucide-react';
import Home from './dashboard/Home';
import AttendanceSiswa from './AttendanceSiswa';
import AttendanceKaryawan from './AttendanceKaryawan';
import RekapAbsensi from './RekapAbsensi';
import UserManagement from './UserManagement';
import DataSiswa from './DataSiswa';
import Exam from './Exam';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Dashboard', path: '/app', icon: <LayoutDashboard size={20} />, roles: ['admin', 'guru', 'siswa', 'karyawan'] },
    { label: 'Absensi Karyawan', path: '/app/absensi-karyawan', icon: <CalendarCheck size={20} />, roles: ['admin', 'guru', 'karyawan'] },
    { label: 'Absensi Siswa', path: '/app/absensi-siswa', icon: <ClipboardList size={20} />, roles: ['admin', 'guru'] },
    { label: 'Ujian Online', path: '/app/ujian', icon: <FileText size={20} />, roles: ['siswa'] },
    { label: 'Rekap Absensi', path: '/app/rekap', icon: <BarChart3 size={20} />, roles: ['admin', 'guru'] },
    { label: 'Data Siswa', path: '/app/data-siswa', icon: <Users size={20} />, roles: ['admin'] },
    { label: 'User Management', path: '/app/users', icon: <Settings size={20} />, roles: ['admin'] },
  ];

  const filteredNav = navItems.filter(item => item.roles.includes(user?.role || ''));

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col pt-6">
        <div className="px-6 mb-10 flex items-center gap-3">
          <div className="p-2 bg-red-50 text-primary rounded-xl">
            <GraduationCap size={24} />
          </div>
          <div>
            <h1 className="font-black text-sm uppercase tracking-tight leading-none">PRIMA UNGGUL</h1>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Portal App</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {filteredNav.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                location.pathname === item.path
                  ? 'bg-primary text-white shadow-lg shadow-red-100'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 italic text-[10px] text-slate-400 text-center font-bold">
          v1.0.4 - Tangerang Selatan
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-100 px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-bold leading-none">{user?.name}</p>
              <p className="text-[10px] font-extrabold text-primary uppercase tracking-widest mt-1">
                {user?.role} {user?.jurusan ? `• ${user?.jurusan}` : ''}
              </p>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-500 hover:text-primary hover:bg-red-50 font-bold text-sm transition-all"
          >
            <LogOut size={18} />
            Keluar
          </button>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/absensi-karyawan" element={<AttendanceKaryawan />} />
            <Route path="/absensi-siswa" element={<AttendanceSiswa />} />
            <Route path="/ujian" element={<Exam />} />
            <Route path="/rekap" element={<RekapAbsensi />} />
            <Route path="/data-siswa" element={<DataSiswa />} />
            <Route path="/users" element={<UserManagement />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
