'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Kanban, CheckSquare, Calendar, Brain, Users, Coffee, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const nav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/pipeline', label: 'Pipeline', icon: Kanban },
  { href: '/tasks', label: 'Tasks', icon: CheckSquare },
  { href: '/calendar', label: 'Calendar', icon: Calendar },
  { href: '/memory', label: 'Memory', icon: Brain },
  { href: '/team', label: 'Team', icon: Users },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`fixed left-0 top-0 h-screen bg-[#111111] border-r border-[#2a2a2a] flex flex-col z-50 transition-all duration-300 ${collapsed ? 'w-16' : 'w-56'}`}>
      <div className="flex items-center gap-2 px-4 py-5 border-b border-[#2a2a2a]">
        <Coffee className="w-6 h-6 text-[#FBDC01] shrink-0" />
        {!collapsed && <span className="font-bold text-lg bg-gradient-to-r from-[#FBDC01] to-[#F7451F] bg-clip-text text-transparent">HappyBeans</span>}
      </div>
      <nav className="flex-1 py-4 space-y-1 px-2">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${active ? 'bg-[#004AB6]/20 text-[#9DBCE2]' : 'text-[#888] hover:text-white hover:bg-white/5'}`}>
              <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-[#004AB6]' : ''}`} />
              {!collapsed && label}
            </Link>
          );
        })}
      </nav>
      <button onClick={() => setCollapsed(!collapsed)} className="p-3 border-t border-[#2a2a2a] text-[#666] hover:text-white transition-colors">
        {collapsed ? <ChevronRight className="w-4 h-4 mx-auto" /> : <ChevronLeft className="w-4 h-4 mx-auto" />}
      </button>
    </aside>
  );
}
