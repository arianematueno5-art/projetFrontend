import { Outlet, useNavigate } from 'react-router-dom';
import { ClipboardList, Wrench, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const TechnicianLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#070A1A] via-[#0B1030] to-[#120A2A] text-white">

      {/* SIDEBAR */}
      <aside className="w-56 bg-white/5 backdrop-blur-xl border-r border-white/10 flex flex-col shrink-0">

        {/* LOGO */}
        <div className="flex items-center gap-2.5 px-4 py-4 border-b border-white/10">
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-lg flex items-center justify-center">
            <Wrench className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-white">TechManager</span>
        </div>

        {/* NAV */}
        <nav className="flex-1 p-3">
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/10 text-emerald-300 text-sm font-medium border border-white/10">
            <ClipboardList className="w-4 h-4" />
            Mes interventions
          </div>
        </nav>

        {/* USER */}
        <div className="p-3 border-t border-white/10 space-y-3">

          <div className="flex items-center gap-2.5 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center shrink-0">
              <span className="text-xs font-semibold text-white">{initials}</span>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">
                {user?.name ?? user?.email}
              </p>
              <p className="text-xs text-gray-400">Technicien</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-300 hover:bg-red-500/10 hover:text-red-400 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-auto p-4">
        <Outlet />
      </main>

    </div>
  );
};

export default TechnicianLayout;