'use client';
import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import type { Id } from '../../../convex/_generated/dataModel';
import KanbanBoard from '@/components/KanbanBoard';
import Modal from '@/components/Modal';
import { Film } from 'lucide-react';

const COLUMNS = [
  { key: 'idea', label: 'Idea', color: '#9DBCE2' },
  { key: 'research', label: 'Research', color: '#004AB6' },
  { key: 'script', label: 'Script', color: '#FBDC01' },
  { key: 'thumbnail', label: 'Thumbnail', color: '#F7451F' },
  { key: 'filming', label: 'Filming', color: '#4F3017' },
  { key: 'editing', label: 'Editing', color: '#FBDC01' },
  { key: 'published', label: 'Published', color: '#22c55e' },
];

type Stage = 'idea' | 'research' | 'script' | 'thumbnail' | 'filming' | 'editing' | 'published';
type Assignee = 'sofi' | 'bodden';
type Priority = 'low' | 'medium' | 'high';

export default function Pipeline() {
  const items = useQuery(api.content.getAll) ?? [];
  const addContent = useMutation(api.content.add);
  const updateContent = useMutation(api.content.update);
  const deleteContent = useMutation(api.content.remove);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', stage: 'idea' as Stage, assignee: 'sofi' as Assignee, priority: 'medium' as Priority });

  const handleMove = (id: string, newStage: string) => {
    updateContent({ id: id as Id<"content">, stage: newStage as Stage });
  };

  const handleAdd = (stage: string) => {
    setForm({ ...form, stage: stage as Stage });
    setModal(true);
  };

  const handleSave = () => {
    addContent({ ...form, description: form.description || undefined });
    setModal(false);
    setForm({ title: '', description: '', stage: 'idea', assignee: 'sofi', priority: 'medium' });
  };

  const handleDelete = (id: string) => {
    deleteContent({ id: id as Id<"content"> });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2"><Film className="w-6 h-6 text-[#FBDC01]" /> Content Pipeline</h1>
          <p className="text-sm text-[#666] mt-1">Track content from idea to publication</p>
        </div>
        <button onClick={() => setModal(true)} className="px-4 py-2 bg-[#004AB6] hover:bg-[#004AB6]/80 text-white rounded-lg text-sm font-medium transition-colors">+ New Content</button>
      </div>
      <KanbanBoard columns={COLUMNS} items={items as unknown as import('@/components/KanbanBoard').KanbanItem[]} statusField="stage" onMove={handleMove} onAdd={handleAdd} onDelete={handleDelete} />
      <Modal open={modal} onClose={() => setModal(false)} title="Add Content">
        <div className="space-y-4">
          <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#004AB6]" />
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#004AB6] h-24 resize-none" />
          <div className="grid grid-cols-3 gap-3">
            <select value={form.stage} onChange={e => setForm({...form, stage: e.target.value as Stage})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm">
              {COLUMNS.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
            </select>
            <select value={form.assignee} onChange={e => setForm({...form, assignee: e.target.value as Assignee})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm">
              <option value="sofi">🦊 Sofi</option><option value="bodden">👤 Bodden</option>
            </select>
            <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value as Priority})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm">
              <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
            </select>
          </div>
          <button onClick={handleSave} disabled={!form.title} className="w-full py-2.5 bg-[#004AB6] hover:bg-[#004AB6]/80 disabled:opacity-30 text-white rounded-lg text-sm font-medium transition-colors">Add Content</button>
        </div>
      </Modal>
    </div>
  );
}
