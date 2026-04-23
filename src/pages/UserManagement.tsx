import { useState } from 'react';
import { UserPlus, Search, MoreVertical, Trash2, Edit2, Shield, User } from 'lucide-react';

const DUMMY_USERS = [
  { id: '1', username: 'admin', name: 'Super Admin', role: 'admin', email: 'admin@pu.sch.id' },
  { id: '2', username: 'rahmat', name: 'Rahmat Hidayat', role: 'guru', email: 'rahmat@pu.sch.id' },
  { id: '3', username: 'siti', name: 'Siti Aminah', role: 'guru', email: 'siti@pu.sch.id' },
  { id: '4', username: '800123', name: 'Budi Santoso', role: 'siswa', email: 'budi@student.pu.sch.id' },
];

export default function UserManagement() {
  const [users, setUsers] = useState(DUMMY_USERS);
  const [search, setSearch] = useState('');

  const filtered = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black mb-2">User Management</h2>
          <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Admin Control Panel • System Security</p>
        </div>
        
        <button className="px-8 py-4 bg-primary text-white rounded-2xl font-black text-sm shadow-xl shadow-red-50 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
          <UserPlus size={20} /> Tambah User Baru
        </button>
      </header>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Cari user (nama atau username)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-primary transition-all outline-none font-bold text-sm"
            />
          </div>
          
          <div className="flex gap-2">
            {['semua', 'admin', 'guru', 'siswa'].map(r => (
              <button key={r} className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors">
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">User</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Role</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Email</th>
                <th className="px-8 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(user => (
                <tr key={user.id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-black text-slate-400">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-sm leading-none mb-1">{user.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">@{user.username}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      user.role === 'admin' ? 'bg-red-50 text-red-600' : 
                      user.role === 'guru' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm font-medium text-slate-500">{user.email}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
