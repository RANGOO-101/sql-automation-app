import { NavLink } from 'react-router-dom';
import { Settings, Activity } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const links = [
  { to: '/', icon: Settings, label: 'Configuration' },
  { to: '/pipelines', icon: Activity, label: 'Pipelines' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-56 flex-col bg-[#1a1a1a]">
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
        <img src="/logo.png" alt="Azura" className="h-9 w-9 rounded-md object-contain" />
        <span className="text-sm font-bold text-white tracking-tight">SQL Automation</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 pt-4">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-md px-3 py-2.5 text-[13px] font-semibold transition-colors ${
                isActive
                  ? 'bg-[#2e7d32] text-white'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon size={16} strokeWidth={2} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
        <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest">Azura v1.0</p>
        <ThemeToggle />
      </div>
    </aside>
  );
}
