import React from 'react';
import { useApp } from '../store/AppContext';
import { 
  Home, Briefcase, FileText, FileSpreadsheet, List, 
  MessageSquare, Heart, Bell, User, Percent, BookOpen, Settings,
  LogOut, Shield, Menu, X, Flame, ChevronRight, Sun, Moon, Gamepad2
} from 'lucide-react';
import Logo from './Logo';

interface AppLayoutProps {
  children: React.ReactNode;
  activePath: string;
  onNavigate: (path: string) => void;
}

export default function AppLayout({ children, activePath, onNavigate }: AppLayoutProps) {
  const { user, signOut, toggleTheme } = useApp();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  if (!user) {
    return <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">Please log in.</div>;
  }

  const menuItems = [
    { name: 'Dashboard', icon: Home, path: '/dashboard' },
    { name: 'Browse Jobs', icon: Briefcase, path: '/jobs' },
    { name: 'Resume Builder', icon: FileText, path: '/resume-builder' },
    { name: 'Cover Letters', icon: FileSpreadsheet, path: '/cover-letter' },
    { name: 'My Applications', icon: List, path: '/applications' },
    { name: 'Interview Prep', icon: Flame, path: '/interview-prep' },
    { name: 'Faithly Games', icon: Gamepad2, path: '/faithly-games' },
    { name: 'Space Dodger', icon: Gamepad2, path: '/space-dodger' },
    { name: 'Community', icon: MessageSquare, path: '/community' },
    { name: 'Career Intel Blog', icon: BookOpen, path: '/blog' },
    { name: 'My Profile', icon: User, path: '/profile' }
  ];

  const totalXpNeeded = user.level * 500;
  const xpPercentage = Math.min((user.xp / totalXpNeeded) * 100, 100);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col md:flex-row font-sans selection:bg-blue-600 selection:text-white">
      {/* Mobile Top Header */}
      <header className="md:hidden bg-neutral-900 border-b border-neutral-800 px-6 py-4 flex items-center justify-between relative z-30">
        <div className="flex items-center gap-2" onClick={() => onNavigate('/dashboard')}>
          <Logo size="sm" />
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleTheme}
            className="p-1.5 rounded-xl bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white transition-all"
            title="Toggle theme"
          >
            {user.theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-blue-500" />}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-1 hover:text-white transition-colors">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:static inset-y-0 left-0 w-64 bg-neutral-900 border-r border-neutral-800 flex flex-col justify-between p-6 z-20 transition-transform duration-300
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="space-y-6">
          {/* Logo & Theme Toggle */}
          <div className="hidden md:flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-2.5" onClick={() => onNavigate('/dashboard')}>
              <Logo size="md" />
            </div>
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-neutral-950 border border-neutral-850 hover:border-neutral-750 text-neutral-400 hover:text-white transition-all shadow-sm"
              title="Toggle dark/light mode"
            >
              {user.theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-500" />
              ) : (
                <Moon className="w-4 h-4 text-blue-500" />
              )}
            </button>
          </div>

          {/* User Profile Summary */}
          <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-full border border-neutral-800 bg-neutral-900 overflow-hidden cursor-pointer"
                onClick={() => onNavigate('/profile')}
              >
                <img src={user.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}`} alt="" className="w-full h-full" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-white truncate hover:underline cursor-pointer" onClick={() => onNavigate('/profile')}>{user.name}</h4>
                <span className="text-[9px] font-bold text-blue-400 px-1.5 py-0.5 bg-blue-950/40 rounded-md uppercase tracking-wider">
                  Level {user.level} 🦅
                </span>
              </div>
            </div>
            {/* XP progress bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[8px] text-neutral-500 uppercase font-bold">
                <span>Experience</span>
                <span>{user.xp} / {totalXpNeeded} XP</span>
              </div>
              <div className="w-full h-1 bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: `${xpPercentage}%` }} />
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePath === item.path || activePath.startsWith(item.path + '/');
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    onNavigate(item.path);
                    setMobileOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all text-left
                    ${isActive 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-950/20' 
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800/60'}
                  `}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </button>
              );
            })}

            {/* Admin Panel Link */}
            {user.subscription_tier === 'admin' && (
              <button
                onClick={() => {
                  onNavigate('/admin');
                  setMobileOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all text-left mt-2
                  ${activePath.startsWith('/admin') 
                    ? 'bg-purple-600 text-white shadow-md' 
                    : 'text-purple-400 hover:text-purple-300 hover:bg-purple-950/20'}
                `}
              >
                <Shield className="w-4 h-4 shrink-0" />
                <span>Admin Console</span>
              </button>
            )}
          </nav>
        </div>

        {/* Subscription state at bottom */}
        <div className="space-y-4 pt-4 border-t border-neutral-800">
          <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl space-y-1.5 text-center">
            <span className="text-[9px] uppercase tracking-wider font-bold text-green-400 block animate-pulse">
              ✨ PRO MEMBER (FREE FOREVER) ✨
            </span>
            <p className="text-[10px] font-medium text-neutral-300">All Premium Features Unlocked</p>
            <p className="text-[8px] text-neutral-500 leading-snug">Every active account supports a child's meal in East Africa (sponsored by us!).</p>
          </div>

          <button 
            onClick={() => {
              signOut();
              onNavigate('/');
            }}
            className="w-full flex items-center gap-3 px-4 py-2 text-xs font-semibold text-neutral-500 hover:text-white hover:bg-neutral-800/40 rounded-xl transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Panel Content Scroll Area */}
      <main className="flex-1 overflow-y-auto px-6 py-8 relative z-10">
        {children}
      </main>
    </div>
  );
}
