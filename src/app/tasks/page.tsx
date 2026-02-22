'use client';
import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import type { Id } from '../../../convex/_generated/dataModel';
import KanbanBoard from '@/components/KanbanBoard';
import Modal from '@/components/Modal';
import { CheckSquare } from 'lucide-react';

const COLUMNS = [
  { key: 'todo', label: 'To Do', color: '#9DBCE2' },
  { key: 'in_progress', label: 'In Progress', color: '#004AB6' },
  { key: 'review', label: 'Review', color: '#FBDC01' },
  { key: 'done', label: 'Done', color: '#22c55e' },
];

const CATEGORIES = ['content', 'research', 'technical', 'strategy', 'admin'] as const;
type Status = 'todo' | 'in_progress' | 'review' | 'done';
type Assignee = 'sofi' | 'bodden';
type Priority = 'low' | 'medium' | 'high';
type Category = typeof CATEGORIES[number];

export default function Tasks() {
  const items = useQuery(api.tasks.getAll) ?? [];
  const addTask = useMutation(api.tasks.add);
  const updateTask = useMutation(api.tasks.update);
  const deleteTask = useMutation(api.tasks.remove);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', status: 'todo' as Status, assignee: 'sofi' as Assignee, priority: 'medium' as Priority, category: 'content' as Category, dueDate: '' });
  const [filter, setFilter] = useState({ assignee: '', category: '' });

  let filtered = items;
  if (filter.assignee) filtered = filtered.filter(t => t.assignee === filter.assignee);
  if (filter.category) filtered = filtered.filter(t => t.category === filter.category);

  const handleMove = (id: string, newStatus: string) => { updateTask({ id: id as Id<"tasks">, status: newStatus as Status }); };
  const handleAdd = (status: string) => { setForm({ ...form, status: status as Status }); setModal(true); };
  const handleDelete = (id: string) => { deleteTask({ id: id as Id<"tasks"> }); };
  const handleSave = () => {
    addTask({ ...form, description: form.description || undefined, dueDate: form.dueDate || undefined });
    setModal(false);
    setForm({ title: '', description: '', status: 'todo', assignee: 'sofi', priority: 'medium', category: 'content', dueDate: '' });
  };

  const catColors: Record<string, string> = { content: 'text-[#004AB6]', research: 'text-[#9DBCE2]', technical: 'text-[#FBDC01]', strategy: 'text-[#F7451F]', admin: 'text-[#666]' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2"><CheckSquare className="w-6 h-6 text-[#004AB6]" /> Tasks Board</h1>
          <p className="text-sm text-[#666] mt-1">Manage team tasks and deliverables</p>
        </div>
        <div className="flex items-center gap-3">
          <select value={filter.assignee} onChange={e => setFilter({...filter, assignee: e.target.value})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-1.5 text-sm text-[#ccc]">
            <option value="">All assignees</option><option value="sofi">🦊 Sofi</option><option value="bodden">👤 Bodden</option>
          </select>
          <select value={filter.category} onChange={e => setFilter({...filter, category: e.target.value})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-1.5 text-sm text-[#ccc]">
            <option value="">All categories</option>{CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button onClick={() => setModal(true)} className="px-4 py-2 bg-[#004AB6] hover:bg-[#004AB6]/80 text-white rounded-lg text-sm font-medium transition-colors">+ New Task</button>
        </div>
      </div>
      <KanbanBoard
        columns={COLUMNS} items={filtered as unknown as import('@/components/KanbanBoard').KanbanItem[]} statusField="status" onMove={handleMove} onAdd={handleAdd} onDelete={handleDelete}
        renderExtra={(item) => {
          const task = item as unknown as { category: string; dueDate?: string };
          return (
            <div className="flex items-center gap-2 mt-2">
              <span className={`text-[10px] font-medium ${catColors[task.category] || ''}`}>{task.category}</span>
              {task.dueDate && <span className="text-[10px] text-[#555]">📅 {task.dueDate}</span>}
            </div>
          );
        }}
      />
      <Modal open={modal} onClose={() => setModal(false)} title="Add Task">
        <div className="space-y-4">
          <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#004AB6]" />
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#004AB6] h-24 resize-none" />
          <div className="grid grid-cols-2 gap-3">
            <select value={form.assignee} onChange={e => setForm({...form, assignee: e.target.value as Assignee})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm"><option value="sofi">🦊 Sofi</option><option value="bodden">👤 Bodden</option></select>
            <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value as Priority})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm"><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select>
            <select value={form.category} onChange={e => setForm({...form, category: e.target.value as Category})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm">{CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}</select>
            <input type="date" value={form.dueDate} onChange={e => setForm({...form, dueDate: e.target.value})} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-white text-sm" />
          </div>
          <button onClick={handleSave} disabled={!form.title} className="w-full py-2.5 bg-[#004AB6] hover:bg-[#004AB6]/80 disabled:opacity-30 text-white rounded-lg text-sm font-medium transition-colors">Add Task</button>
        </div>
      </Modal>
    </div>
  );
}
