import React from 'react';
import { 
  Home, Eye, Flame, History, MessageSquare, Info, 
  User, LayoutDashboard, LogOut, Palette, Moon, Sun, Trees 
} from 'lucide-react';
import { PageType, ThemeType } from '../types';

interface SidebarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  onLogout: () => void;
  userEmail: string;
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentPage, 
  onNavigate, 
  onLogout, 
  userEmail,
  currentTheme,
  onThemeChange
}) => {
  
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'prediction', label: 'Prediction', icon: Eye },
    { id: 'heatmap', label: 'AI Heatmap', icon: Flame },
    { id: 'history', label: 'History', icon: History },
  ];

  const supportItems = [
    { id: 'contact', label: 'Contact & Feedback', icon: MessageSquare },
    { id: 'about', label: 'About', icon: Info },
  ];

  const accountItems = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  return (
    <div className="w-64 h-screen bg-app-surface border-r border-app-border text-app-text flex flex-col fixed left-0 top-0 z-50 overflow-y-auto transition-colors duration-300">
      {/* Logo Area */}
      <div className="p-6 flex items-center gap-3 border-b border-app-border">
        <div className="w-10 h-10 bg-app-accent rounded-xl flex items-center justify-center shadow-lg shadow-app-accent/30">
          <Eye className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Eye Disease</h1>
          <p className="text-xs text-app-muted font-medium">Detection</p>
        </div>
      </div>

      {/* Menu Section */}
      <div className="flex-1 px-4 py-6 space-y-8">
        <div>
          <p className="px-2 text-xs font-semibold text-app-muted uppercase tracking-wider mb-2">Menu</p>
          <div className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as PageType)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === item.id 
                    ? 'bg-app-accent text-white shadow-md' 
                    : 'text-app-muted hover:bg-app-highlight hover:text-app-text'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="px-2 text-xs font-semibold text-app-muted uppercase tracking-wider mb-2">Theme</p>
          <div className="grid grid-cols-3 gap-2 px-2">
             <button 
               onClick={() => onThemeChange('midnight')}
               className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-all ${
                 currentTheme === 'midnight' 
                   ? 'bg-slate-800 border-blue-500 text-blue-400' 
                   : 'bg-app-highlight border-transparent text-app-muted hover:border-app-muted'
               }`}
               title="Midnight"
             >
               <Moon className="w-4 h-4 mb-1" />
               <span className="text-[10px]">Dark</span>
             </button>
             <button 
               onClick={() => onThemeChange('clinical')}
               className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-all ${
                 currentTheme === 'clinical' 
                   ? 'bg-white border-blue-500 text-blue-600' 
                   : 'bg-app-highlight border-transparent text-app-muted hover:border-app-muted'
               }`}
               title="Clinical"
             >
               <Sun className="w-4 h-4 mb-1" />
               <span className="text-[10px]">Light</span>
             </button>
             <button 
               onClick={() => onThemeChange('forest')}
               className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-all ${
                 currentTheme === 'forest' 
                   ? 'bg-teal-900 border-emerald-500 text-emerald-400' 
                   : 'bg-app-highlight border-transparent text-app-muted hover:border-app-muted'
               }`}
               title="Forest"
             >
               <Trees className="w-4 h-4 mb-1" />
               <span className="text-[10px]">Nature</span>
             </button>
          </div>
        </div>

        <div>
          <p className="px-2 text-xs font-semibold text-app-muted uppercase tracking-wider mb-2">Account</p>
          <div className="space-y-1">
            {accountItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as PageType)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === item.id 
                    ? 'bg-app-accent text-white shadow-md' 
                    : 'text-app-muted hover:bg-app-highlight hover:text-app-text'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* User Footer */}
      <div className="p-4 border-t border-app-border bg-app-highlight/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 p-0.5">
            <div className="w-full h-full rounded-full bg-app-surface flex items-center justify-center overflow-hidden">
               <User className="w-6 h-6 text-app-muted" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-app-text truncate">CH Ramakrishna</p>
            <p className="text-xs text-app-muted truncate">{userEmail}</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-app-highlight text-red-400 hover:bg-red-500/10 hover:text-red-500 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );
};