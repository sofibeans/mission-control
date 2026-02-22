'use client';
import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import type { Id } from '../../../convex/_generated/dataModel';
import Modal from '@/components/Modal';
import { Brain, Search, Plus, Tag, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';

const CATEGORIES = ['learning', 'decision', 'research', 'personal', 'strategy'] as const;
const catIcons: Record<string, string> = { learning: '📚', decision: '⚖️', research: '🔬', personal: '💭', strategy: '🎯' };
const catColors: Record<string, string> = { learning: 'bg-[#004AB6]/15 text-[#9DBCE2]', decision: 'bg-[#FBDC01]/15 text-[#FBDC01]', research: 'bg-[#F7451F]/15 text-[#F7451F]', personal: 'bg-[#4F3017]/30 text-[#c4956a]', strategy: 'bg-[#9DBCE2]/15 text-[#9DBCE2]' };

type MemCategory = typeof CATEGORIES[number];

export default function MemoryPage() {
  const memories = useQuery(api.memories.getAll) ?? [];
  const addMemory = useMutation(api.memories.add);
  const deleteMemory = useMutation(api.memories.remove);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', category: 'learning' as MemCategory, tags: '' });

  let filtered = [...memories];
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(m => m.title.toLowerCase().includes(q) || m.content.toLowerCase().includes(q) || m.tags.some(t => t.toLowerCase().includes(q)));
  }
  if (catFilter) filtered = filtered.filter(m => m.category === catFilter);

  const handleSave = () => {
    addMemory({ title: form.title, content: form.content, category: form.category, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) });
    setModal(false);
    setForm({ title: '', content: '', category: 'learning', tags: '' });
  };

  const handleDelete = (id: string) => { deleteMemory({ id: id as Id<"memories"> }); };

  const formatDate = (ts: number) => new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2"><Brain className="w-6 h-6 text-[#9DBCE2]" /> Memory</h1>
          <p className="text-sm text-[#666] mt-1">Knowledge base & learnings</p>
        </div>
        <button onClick={() => setModal(true)} className="px-4 py-2 bg-[#004AB6] hover:bg-[#004AB6]/80 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"><Plus className="w-4 h-4" /> New Entry</button>
      </div>

      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search memories..." className="w-full bg-[#161616] border border-[#2a2a2a] rounded-lg pl-10 pr-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#004AB6]" />
        </div>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="bg-[#161616] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-[#ccc] text-sm">
          <option value="">All categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{catIcons[c]} {c}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {filtered.sort((a, b) => b.createdAt - a.createdAt).map(m => (
          <div key={m._id} className="bg-[#161616] border border-[#2a2a2a] rounded-xl overflow-hidden hover:border-[#3a3a3a] transition-all">
            <div className="flex items-center justify-between p-4 cursor-pointer" onClick={() => setExpanded(expanded === m._id ? null : m._id)}>
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="text-xl">{catIcons[m.category]}</span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white truncate">{m.title}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${catColors[m.category]}`}>{m.category}</span>
                    <span className="text-[10px] text-[#555]">{formatDate(m.createdAt)}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={e => { e.stopPropagation(); handleDelete(m._id); }} className="text-[#333] hover:text-[#F7451F] transition-colors"><Trash2 className="w-4 h-4" /></button>
                {expanded === m._id ? <ChevronUp className="w-4 h-4 text-[#666]" /> : <ChevronDown className="w-4 h-4 text-[#666]" />}
              </div>
            </div>
            {expanded === m._id && (
              <div className="px-4 pb-4 border-t border-[#2a2a2a] pt-3">
                <div className="text-sm text-[#ccc] whitespace-pre-wrap leading-relaxed">{m.content}</div>
                {m.tags.length > 0 && (
                  <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                    <Tag className="w-3 h-3 text-[#555]" />
                    {m.tags.map(t => <span key={t} className="text-[10px] px-2 py-0.5 bg-[#004AB6]/10 text-[#9DBCE2] rounded-full">{t}</span>)}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && <div className="text-center text-[#666] py-12">No memories found</div>}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="New Memory">
        <div className="space-y-4">
          <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#004AB6]" />
          <textarea placeholder="Content (markdown supported)" value={form.content} onChange={e => setForm({...form, content: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#004AB6] h-32 resize-none" />
          <div className="grid grid-cols-2 gap-3">
            <select value={form.category} onChange={e => setForm({...form, category: e.target.value as MemCategory})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm">
              {CATEGORIES.map(c => <option key={c} value={c}>{catIcons[c]} {c}</option>)}
            </select>
            <input placeholder="Tags (comma-separated)" value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm" />
          </div>
          <button onClick={handleSave} disabled={!form.title || !form.content} className="w-full py-2.5 bg-[#004AB6] hover:bg-[#004AB6]/80 disabled:opacity-30 text-white rounded-lg text-sm font-medium transition-colors">Save Memory</button>
        </div>
      </Modal>
    </div>
  );
}
