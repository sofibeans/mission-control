'use client';
import { useEffect, useState } from 'react';
import { store, Task, Content, CalendarEvent, Memory } from '@/lib/store';
import { Zap, Film, Calendar, Brain, TrendingUp, Clock } from 'lucide-react';

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [content, setContent] = useState<Content[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setTasks(store.tasks.getAll()); setContent(store.content.getAll()); setEvents(store.events.getAll()); setMemories(store.memories.getAll()); setMounted(true); }, []);

  if (!mounted) return <div className="flex items-center justify-center h-screen text-[#666]">Loading...</div>;

  const activeTasks = tasks.filter(t => t.status !== 'done').length;
  const highPriority = tasks.filter(t => t.priority === 'high' && t.status !== 'done').length;
  const inPipeline = content.filter(c => c.stage !== 'published').length;
  const upcomingEvents = events.filter(e => { const d = new Date(e.date); const now = new Date(); const diff = d.getTime() - now.getTime(); return diff >= 0 && diff < 2 * 86400000; });

  const stages = ['idea', 'research', 'script', 'thumbnail', 'filming', 'editing', 'published'];
  const stageLabels: Record<string, string> = { idea: '💡 Idea', research: '🔍 Research', script: '📝 Script', thumbnail: '🎨 Thumbnail', filming: '🎬 Filming', editing: '✂️ Editing', published: '🚀 Published' };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-[#FBDC01] to-[#F7451F] bg-clip-text text-transparent">Mission Control</h1>
        <p className="text-[#666] mt-1">Welcome back! Here&apos;s what&apos;s happening with HappyBeans.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Active Tasks', value: activeTasks, icon: Zap, color: '#004AB6', sub: `${highPriority} high priority` },
          { label: 'In Pipeline', value: inPipeline, icon: Film, color: '#FBDC01', sub: `${content.filter(c=>c.stage==='editing').length} in editing` },
          { label: 'Upcoming Events', value: upcomingEvents.length, icon: Calendar, color: '#F7451F', sub: 'Next 48 hours' },
          { label: 'Memories', value: memories.length, icon: Brain, color: '#9DBCE2', sub: 'Knowledge base entries' },
        ].map(({ label, value, icon: Icon, color, sub }) => (
          <div key={label} className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-5 hover:border-[#3a3a3a] transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-[#888]">{label}</span>
              <Icon className="w-5 h-5" style={{ color }} />
            </div>
            <div className="text-3xl font-bold text-white">{value}</div>
            <div className="text-xs text-[#555] mt-1">{sub}</div>
          </div>
        ))}
      </div>

      {/* Pipeline Progress */}
      <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-[#FBDC01]" /> Content Pipeline</h2>
        <div className="flex gap-2">
          {stages.map(s => {
            const count = content.filter(c => c.stage === s).length;
            return (
              <div key={s} className="flex-1 text-center">
                <div className={`h-2 rounded-full mb-2 ${count > 0 ? 'bg-gradient-to-r from-[#004AB6] to-[#9DBCE2]' : 'bg-[#2a2a2a]'}`} />
                <div className="text-lg font-bold text-white">{count}</div>
                <div className="text-[10px] text-[#666] uppercase">{stageLabels[s]}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two column bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-[#F7451F]" /> Upcoming</h2>
          <div className="space-y-3">
            {events.slice(0, 5).map(e => (
              <div key={e.id} className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg border border-[#222]">
                <div className={`w-1 h-10 rounded-full ${e.type === 'content' ? 'bg-[#004AB6]' : e.type === 'task' ? 'bg-[#FBDC01]' : 'bg-[#F7451F]'}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{e.title}</div>
                  <div className="text-xs text-[#666]">{e.date} {e.time && `at ${e.time}`}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Memories */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Brain className="w-5 h-5 text-[#9DBCE2]" /> Recent Memories</h2>
          <div className="space-y-3">
            {memories.slice(0, 4).map(m => (
              <div key={m.id} className="p-3 bg-[#1a1a1a] rounded-lg border border-[#222]">
                <div className="text-sm font-medium text-white">{m.title}</div>
                <div className="text-xs text-[#666] mt-1 line-clamp-2">{m.content.replace(/[*#\n]/g, ' ').slice(0, 120)}...</div>
                <div className="flex gap-1 mt-2">
                  {m.tags.slice(0, 3).map(t => <span key={t} className="text-[10px] px-1.5 py-0.5 bg-[#004AB6]/15 text-[#9DBCE2] rounded">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
