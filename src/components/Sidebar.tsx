import React from 'react';
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  Users, 
  ShieldAlert, 
  BookOpen, 
  Bell, 
  Search, 
  User, 
  Settings,
  Menu,
  X,
  Plus
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }: any) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'audit', label: 'Smart Audit', icon: ClipboardCheck },
    { id: 'experience', label: 'Patient XP', icon: Users },
    { id: 'risk', label: 'Risk Mgmt', icon: ShieldAlert },
    { id: 'training', label: 'E-Learning', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <aside className={cn(
        "fixed top-0 left-0 h-full w-64 bg-slate-900 border-r border-slate-800 z-50 transition-transform lg:translate-x-0 ml-0",
        !isOpen && "-translate-x-full"
      )}>
        <div className="flex flex-col h-full text-slate-300">
          <div className="p-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <ShieldAlert className="text-white" size={18} />
              </div>
              <div>
                <span className="font-bold text-white tracking-tight block">جودة-تك الصحية</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest leading-none">منصة التميز الرقمي</span>
              </div>
            </div>
            {/* ... hide close button on desktop ... */}
            <button onClick={() => setIsOpen(false)} className="lg:hidden absolute top-6 right-4 text-slate-500">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 py-4 text-sm font-medium">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-6 py-3 transition-all group border-l-4",
                  activeTab === item.id 
                    ? "bg-[#1e293b] text-white border-blue-500" 
                    : "text-slate-400 border-transparent hover:bg-[#1e293b] hover:text-white"
                )}
              >
                <item.icon size={18} className={cn(activeTab === item.id ? "text-blue-500" : "text-slate-500 group-hover:text-slate-300")} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-800 bg-slate-950/50 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                آ ع
              </div>
              <div>
                <p className="text-xs font-semibold text-white leading-none">آية عادل كامل</p>
                <p className="text-[10px] text-slate-500 italic mt-1 leading-none">مدير جودة النظام</p>
              </div>
            </div>
            
            <div className="pt-3 border-t border-slate-800 opacity-60 hover:opacity-100 transition-opacity">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1 italic">تصميم وبرمجة</p>
              <p className="text-[10px] font-bold text-white leading-tight">دكتور. أحمد حمدي عاشور الغول</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export const Header = ({ setIsOpen, facilityName }: any) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-4">
        <button onClick={() => setIsOpen(true)} className="lg:hidden p-2 text-slate-500">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="status-dot bg-emerald-500"></span>
            <span className="text-sm font-bold text-slate-700">{facilityName}</span>
          </div>
          <div className="hidden md:block h-4 w-px bg-slate-200" />
          <div className="hidden md:block text-xs text-slate-500 font-medium">التحديث الأخير: اليوم، 10:45 صباحاً</div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
          <Search size={14} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="البحث في المنظمة..." 
            className="bg-transparent text-[11px] outline-none w-40 text-slate-600"
          />
        </div>
        <div className="text-xs font-bold text-blue-700 hidden sm:block">إطار التميز المطور رقمياً</div>
        <button className="relative p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-all">
          <Bell size={18} />
          <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white" />
        </button>
      </div>
    </header>
  );
};
