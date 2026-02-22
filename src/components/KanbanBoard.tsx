'use client';
import { useState, useRef } from 'react';
import { Plus, X, GripVertical } from 'lucide-react';

export interface KanbanItem {
  _id: string;
  title: string;
  description?: string;
  assignee: string;
  priority: string;
  [key: string]: string | number | undefined | boolean | string[];
}

interface Column {
  key: string;
  label: string;
  color: string;
}

interface Props {
  columns: Column[];
  items: KanbanItem[];
  statusField: string;
  onMove: (id: string, newStatus: string) => void;
  onAdd?: (status: string) => void;
  onEdit?: (item: KanbanItem) => void;
  onDelete?: (id: string) => void;
  renderExtra?: (item: KanbanItem) => React.ReactNode;
}

const priorityColors: Record<string, string> = {
  high: 'bg-[#F7451F]/20 text-[#F7451F]',
  medium: 'bg-[#FBDC01]/20 text-[#FBDC01]',
  low: 'bg-[#9DBCE2]/20 text-[#9DBCE2]',
};

export default function KanbanBoard({ columns, items, statusField, onMove, onAdd, onEdit, onDelete, renderExtra }: Props) {
  const [dragId, setDragId] = useState<string | null>(null);
  const dragOverCol = useRef<string | null>(null);

  return (
    <div className="flex gap-4 overflow-x-auto pb-4" style={{ minHeight: 'calc(100vh - 160px)' }}>
      {columns.map(col => {
        const colItems = items.filter(i => i[statusField] === col.key);
        return (
          <div
            key={col.key}
            className="flex-shrink-0 w-72 bg-[#111] rounded-xl border border-[#2a2a2a] flex flex-col"
            onDragOver={e => { e.preventDefault(); dragOverCol.current = col.key; e.currentTarget.classList.add('drag-over'); }}
            onDragLeave={e => { e.currentTarget.classList.remove('drag-over'); }}
            onDrop={e => { e.preventDefault(); e.currentTarget.classList.remove('drag-over'); if (dragId) { onMove(dragId, col.key); setDragId(null); } }}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2a2a]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                <span className="text-sm font-semibold text-[#ccc]">{col.label}</span>
                <span className="text-xs text-[#666] bg-[#1a1a1a] px-1.5 py-0.5 rounded">{colItems.length}</span>
              </div>
              {onAdd && <button onClick={() => onAdd(col.key)} className="text-[#666] hover:text-white transition-colors"><Plus className="w-4 h-4" /></button>}
            </div>
            <div className="flex-1 p-2 space-y-2 overflow-y-auto">
              {colItems.map(item => (
                <div
                  key={item._id}
                  draggable
                  onDragStart={() => setDragId(item._id)}
                  onDragEnd={() => setDragId(null)}
                  className={`group bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-3 cursor-grab active:cursor-grabbing hover:border-[#3a3a3a] transition-all ${dragId === item._id ? 'opacity-50' : ''}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2 flex-1 min-w-0">
                      <GripVertical className="w-4 h-4 text-[#333] shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="flex-1 min-w-0">
                        <button onClick={() => onEdit?.(item)} className="text-sm font-medium text-white hover:text-[#9DBCE2] transition-colors text-left truncate block w-full">{item.title}</button>
                        {item.description && <p className="text-xs text-[#666] mt-1 line-clamp-2">{item.description as string}</p>}
                      </div>
                    </div>
                    {onDelete && <button onClick={() => onDelete(item._id)} className="text-[#333] hover:text-[#F7451F] opacity-0 group-hover:opacity-100 transition-all"><X className="w-3 h-3" /></button>}
                  </div>
                  <div className="flex items-center justify-between mt-2.5">
                    <span className={`text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded ${priorityColors[item.priority] || ''}`}>{item.priority}</span>
                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${item.assignee === 'sofi' ? 'bg-[#F7451F]/15 text-[#F7451F]' : 'bg-[#004AB6]/15 text-[#9DBCE2]'}`}>{item.assignee === 'sofi' ? '🦊 Sofi' : '👤 Bodden'}</span>
                  </div>
                  {renderExtra?.(item)}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
