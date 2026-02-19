'use client';
import { useEffect, useState } from 'react';
import { store, TeamMember } from '@/lib/store';
import { Users, Bot, User, Activity, Zap } from 'lucide-react';

export default function TeamPage() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setTeam(store.team.getAll()); setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2"><Users className="w-6 h-6 text-[#FBDC01]" /> Team</h1>
        <p className="text-sm text-[#666] mt-1">HappyBeans crew</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map(m => (
          <div key={m.id} className="bg-[#161616] border border-[#2a2a2a] rounded-2xl overflow-hidden hover:border-[#3a3a3a] transition-all group">
            {/* Banner */}
            <div className="h-20 relative" style={{ background: `linear-gradient(135deg, ${m.accentColor}40, ${m.accentColor}10)` }}>
              <div className="absolute -bottom-8 left-6">
                <div className="w-16 h-16 rounded-2xl border-4 border-[#161616] flex items-center justify-center text-3xl" style={{ background: `${m.accentColor}20` }}>
                  {m.type === 'ai' ? '🦊' : '👤'}
                </div>
              </div>
            </div>

            <div className="pt-12 px-6 pb-6">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white">{m.name}</h3>
                {m.type === 'ai' ? <Bot className="w-4 h-4 text-[#F7451F]" /> : <User className="w-4 h-4 text-[#004AB6]" />}
              </div>
              <p className="text-sm text-[#888] mt-0.5">{m.role}</p>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4" style={{ color: m.accentColor }} />
                  <span className="text-xs text-[#666]">Status:</span>
                  <span className={`text-xs font-medium ${m.status === 'active' ? 'text-green-400' : 'text-[#666]'}`}>
                    <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1 ${m.status === 'active' ? 'bg-green-400' : 'bg-[#666]'}`} />
                    {m.status}
                  </span>
                </div>
                {m.currentTask && (
                  <div className="flex items-start gap-2">
                    <Zap className="w-4 h-4 shrink-0 mt-0.5" style={{ color: m.accentColor }} />
                    <div>
                      <span className="text-xs text-[#666]">Current task:</span>
                      <p className="text-sm text-white mt-0.5">{m.currentTask}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Placeholder card */}
        <div className="bg-[#161616] border border-dashed border-[#2a2a2a] rounded-2xl flex flex-col items-center justify-center py-12 text-center hover:border-[#3a3a3a] transition-all cursor-pointer">
          <div className="w-16 h-16 rounded-2xl bg-[#1a1a1a] flex items-center justify-center text-3xl mb-4">🤖</div>
          <h3 className="text-sm font-semibold text-[#666]">Future Sub-Agent</h3>
          <p className="text-xs text-[#444] mt-1">Coming soon...</p>
        </div>
      </div>
    </div>
  );
}
