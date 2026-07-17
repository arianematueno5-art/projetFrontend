import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Plus, History, Wrench, LogOut, User, MessageSquare } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/client',           label: 'Tableau de bord',        icon: LayoutDashboard, end: true },
  { to: '/client/new',       label: 'Nouvelle demande',       icon: Plus                       },
  { to: '/client/messages',  label: 'Messagerie',             icon: MessageSquare              },
  { to: '/client/profile',   label: 'Profils techniciens',    icon: User                       },
  { to: '/client/history',   label: 'Historique',             icon: History                    },
];

export default function ClientLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = user?.firstName
    ? (user.firstName[0] + (user.lastName?.[0] ?? '')).toUpperCase()
    : user?.name
      ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
      : '?';

  const displayName = user?.firstName
    ? `${user.firstName} ${user.lastName ?? ''}`.trim()
    : user?.name ?? user?.email ?? '';

  return (
    <div className="min-h-screen flex bg-[#0a0e27] text-white">

      {/* glow ambiant */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-purple-500/8 rounded-full blur-3xl pointer-events-none" />

      {/* ── SIDEBAR ── */}
      <aside className="w-60 shrink-0 flex flex-col bg-white/5 backdrop-blur-xl border-r border-white/10 relative z-10 sticky top-0 h-screen">

        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shrink-0">
            <Wrench className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">
              <span className="text-violet-400">Tech</span>
              <span className="text-white">Home</span>
            </h1>
            <p className="text-[10px] text-violet-400 uppercase tracking-widest font-medium">Particulier</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600/25 to-purple-600/15 text-violet-300 border border-violet-500/20'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
                }`
              }>
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User + Logout */}
        <div className="p-3 border-t border-white/10 space-y-2 shrink-0">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shrink-0 text-xs font-bold text-white">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{displayName}</p>
              <p className="text-[10px] text-violet-400">Particulier</p>
            </div>
          </div>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
          >
            <LogOut className="w-4 h-4" /> Déconnexion
          </button>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="flex-1 overflow-auto relative z-10 bg-gradient-to-br from-white via-violet-50 to-white">
        <Outlet />
      </main>
    </div>
  );
}
