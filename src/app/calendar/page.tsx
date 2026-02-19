'use client';
import { useEffect, useState } from 'react';
import { store, CalendarEvent } from '@/lib/store';
import Modal from '@/components/Modal';
import { Calendar as CalIcon, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const typeColors: Record<string, string> = { content: 'bg-[#004AB6]', task: 'bg-[#FBDC01]', cron: 'bg-[#F7451F]', deadline: 'bg-[#9DBCE2]' };
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function CalendarPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(1); // 0-indexed
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title: '', date: '', time: '', type: 'task' as CalendarEvent['type'] });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEvents(store.events.getAll());
    const now = new Date();
    setYear(now.getFullYear());
    setMonth(now.getMonth());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date().toISOString().split('T')[0];

  const cells: (number | null)[] = Array(firstDay).fill(null).concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));
  while (cells.length % 7 !== 0) cells.push(null);

  const prev = () => { if (month === 0) { setMonth(11); setYear(year - 1); } else setMonth(month - 1); };
  const next = () => { if (month === 11) { setMonth(0); setYear(year + 1); } else setMonth(month + 1); };

  const dateStr = (d: number) => `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const dayEvents = (d: number) => events.filter(e => e.date === dateStr(d));
  const selectedEvents = selectedDay ? events.filter(e => e.date === selectedDay) : [];

  const handleSave = () => {
    store.events.add({ title: form.title, date: form.date, time: form.time || undefined, type: form.type });
    setEvents(store.events.getAll());
    setModal(false);
    setForm({ title: '', date: '', time: '', type: 'task' });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2"><CalIcon className="w-6 h-6 text-[#F7451F]" /> Calendar</h1>
          <p className="text-sm text-[#666] mt-1">Content schedule & deadlines</p>
        </div>
        <button onClick={() => { setForm({ ...form, date: today }); setModal(true); }} className="px-4 py-2 bg-[#004AB6] hover:bg-[#004AB6]/80 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"><Plus className="w-4 h-4" /> Add Event</button>
      </div>

      <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
          <button onClick={prev} className="text-[#666] hover:text-white transition-colors"><ChevronLeft className="w-5 h-5" /></button>
          <h2 className="text-lg font-semibold text-white">{MONTHS[month]} {year}</h2>
          <button onClick={next} className="text-[#666] hover:text-white transition-colors"><ChevronRight className="w-5 h-5" /></button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-[#2a2a2a]">
          {DAYS.map(d => <div key={d} className="text-center text-xs text-[#666] font-medium py-2">{d}</div>)}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7">
          {cells.map((day, i) => {
            const ds = day ? dateStr(day) : '';
            const evts = day ? dayEvents(day) : [];
            const isToday = ds === today;
            const isSelected = ds === selectedDay;
            return (
              <div key={i} onClick={() => day && setSelectedDay(ds)} className={`min-h-24 p-2 border-b border-r border-[#1a1a1a] cursor-pointer transition-colors ${day ? 'hover:bg-[#1a1a1a]' : ''} ${isSelected ? 'bg-[#004AB6]/10' : ''}`}>
                {day && (
                  <>
                    <div className={`text-sm mb-1 ${isToday ? 'w-6 h-6 rounded-full bg-[#004AB6] text-white flex items-center justify-center font-bold' : 'text-[#888]'}`}>{day}</div>
                    <div className="space-y-1">
                      {evts.slice(0, 3).map(e => (
                        <div key={e.id} className={`text-[10px] px-1.5 py-0.5 rounded text-white truncate ${typeColors[e.type] || 'bg-[#333]'}`}>{e.title}</div>
                      ))}
                      {evts.length > 3 && <div className="text-[10px] text-[#666]">+{evts.length - 3} more</div>}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected day detail */}
      {selectedDay && selectedEvents.length > 0 && (
        <div className="mt-4 bg-[#161616] border border-[#2a2a2a] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-3">{selectedDay}</h3>
          <div className="space-y-2">
            {selectedEvents.map(e => (
              <div key={e.id} className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg">
                <div className={`w-2 h-8 rounded-full ${typeColors[e.type]}`} />
                <div>
                  <div className="text-sm text-white font-medium">{e.title}</div>
                  <div className="text-xs text-[#666]">{e.time || 'All day'} · {e.type}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="flex gap-4 mt-4">
        {Object.entries(typeColors).map(([type, color]) => (
          <div key={type} className="flex items-center gap-1.5"><div className={`w-2.5 h-2.5 rounded-full ${color}`} /><span className="text-xs text-[#666] capitalize">{type}</span></div>
        ))}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Add Event">
        <div className="space-y-4">
          <input placeholder="Event title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#004AB6]" />
          <div className="grid grid-cols-3 gap-3">
            <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm" />
            <input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm" />
            <select value={form.type} onChange={e => setForm({...form, type: e.target.value as CalendarEvent['type']})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm">
              <option value="content">Content</option><option value="task">Task</option><option value="cron">Cron</option><option value="deadline">Deadline</option>
            </select>
          </div>
          <button onClick={handleSave} disabled={!form.title || !form.date} className="w-full py-2.5 bg-[#004AB6] hover:bg-[#004AB6]/80 disabled:opacity-30 text-white rounded-lg text-sm font-medium transition-colors">Add Event</button>
        </div>
      </Modal>
    </div>
  );
}
