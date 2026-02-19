// localStorage-based data store with seed data

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  assignee: 'bodden' | 'sofi';
  priority: 'low' | 'medium' | 'high';
  category: 'content' | 'research' | 'technical' | 'strategy' | 'admin';
  dueDate?: string;
  createdAt: number;
  updatedAt: number;
}

export interface Content {
  id: string;
  title: string;
  description?: string;
  stage: 'idea' | 'research' | 'script' | 'thumbnail' | 'filming' | 'editing' | 'published';
  assignee: 'bodden' | 'sofi';
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
  updatedAt: number;
}

export interface Memory {
  id: string;
  title: string;
  content: string;
  category: 'learning' | 'decision' | 'research' | 'personal' | 'strategy';
  tags: string[];
  createdAt: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  date: string;
  time?: string;
  type: 'content' | 'task' | 'cron' | 'deadline';
  createdAt: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  type: 'human' | 'ai';
  status: 'active' | 'idle';
  currentTask?: string;
  accentColor: string;
  createdAt: number;
}

const uid = () => Math.random().toString(36).slice(2, 10);
const now = Date.now();
const day = 86400000;

const SEED_TASKS: Task[] = [
  { id: uid(), title: 'Research trending coffee recipes', description: 'Look into viral TikTok coffee trends for Q1', status: 'in_progress', assignee: 'sofi', priority: 'high', category: 'research', dueDate: '2026-02-20', createdAt: now - 2*day, updatedAt: now },
  { id: uid(), title: 'Edit latte art tutorial video', description: 'Final cut with color grading and music', status: 'in_progress', assignee: 'bodden', priority: 'high', category: 'content', dueDate: '2026-02-19', createdAt: now - 3*day, updatedAt: now },
  { id: uid(), title: 'Update brand guidelines doc', description: 'Add new color palette and font choices', status: 'todo', assignee: 'sofi', priority: 'medium', category: 'admin', dueDate: '2026-02-25', createdAt: now - day, updatedAt: now },
  { id: uid(), title: 'Plan collaboration with @CoffeeNerd', description: 'DM sent, waiting for reply. Prepare collab pitch deck.', status: 'review', assignee: 'bodden', priority: 'medium', category: 'strategy', createdAt: now - 5*day, updatedAt: now },
  { id: uid(), title: 'Set up Instagram Reels scheduler', description: 'Configure auto-posting for best engagement times', status: 'todo', assignee: 'sofi', priority: 'low', category: 'technical', dueDate: '2026-02-28', createdAt: now - day, updatedAt: now },
  { id: uid(), title: 'Write script for espresso basics', description: 'Beginner-friendly script covering grind, dose, yield', status: 'todo', assignee: 'sofi', priority: 'high', category: 'content', dueDate: '2026-02-22', createdAt: now, updatedAt: now },
  { id: uid(), title: 'Order new coffee beans for tasting', description: 'Ethiopian Yirgacheffe + Colombian Huila samples', status: 'done', assignee: 'bodden', priority: 'low', category: 'admin', createdAt: now - 7*day, updatedAt: now - 2*day },
  { id: uid(), title: 'Analyze last month YouTube analytics', description: 'Pull retention, CTR, and subscriber growth data', status: 'done', assignee: 'sofi', priority: 'medium', category: 'strategy', createdAt: now - 10*day, updatedAt: now - 3*day },
];

const SEED_CONTENT: Content[] = [
  { id: uid(), title: '☕ Top 5 Budget Espresso Machines 2026', description: 'Comparison video with hands-on testing of each machine under $300', stage: 'filming', assignee: 'bodden', priority: 'high', createdAt: now - 10*day, updatedAt: now },
  { id: uid(), title: '🎨 Latte Art for Beginners', description: 'Step-by-step tutorial from basic heart to rosetta', stage: 'editing', assignee: 'bodden', priority: 'high', createdAt: now - 14*day, updatedAt: now },
  { id: uid(), title: '🌍 Ethiopian vs Colombian Coffee', description: 'Taste test and origin story comparison', stage: 'script', assignee: 'sofi', priority: 'medium', createdAt: now - 5*day, updatedAt: now },
  { id: uid(), title: '💡 Cold Brew Hacks Nobody Talks About', description: 'Unique cold brew techniques: nitrogen infusion, flash chill, etc.', stage: 'idea', assignee: 'sofi', priority: 'low', createdAt: now - 2*day, updatedAt: now },
  { id: uid(), title: '🏠 My Home Coffee Setup Tour 2026', description: 'Updated setup tour showing new equipment and workflow', stage: 'published', assignee: 'bodden', priority: 'medium', createdAt: now - 30*day, updatedAt: now - 15*day },
];

const SEED_MEMORIES: Memory[] = [
  { id: uid(), title: 'Best posting times discovered', content: 'After analyzing 3 months of data:\n- **YouTube:** Tuesday & Thursday 2pm EST\n- **Instagram Reels:** Mon/Wed/Fri 11am EST\n- **Shorts:** Daily 6pm EST\n\nEngagement drops 40% on weekends.', category: 'learning', tags: ['analytics', 'scheduling', 'youtube', 'instagram'], createdAt: now - 5*day },
  { id: uid(), title: 'Decision: Focus on espresso content', content: 'Espresso-related videos get 2.3x more views than pour-over content. Shifting 70% of content calendar to espresso/milk-based drinks. Keep pour-over as monthly "chill" series.', category: 'decision', tags: ['content-strategy', 'espresso', 'analytics'], createdAt: now - 12*day },
  { id: uid(), title: 'Competitor analysis: James Hoffmann style', content: 'Key takeaways from studying top coffee YouTubers:\n- Long-form educational content performs best\n- Personality-driven thumbnails > product shots\n- Comment engagement within first 2 hours is critical\n- Behind-the-scenes content builds loyalty', category: 'research', tags: ['competitors', 'youtube', 'strategy'], createdAt: now - 20*day },
  { id: uid(), title: 'Brand voice guidelines', content: 'HappyBeans tone:\n- **Warm & approachable** — like a friend showing you their hobby\n- **Educational but not pretentious** — explain without gatekeeping\n- **Enthusiastic** — genuine excitement about coffee\n- Avoid: jargon without explanation, elitist language, negativity about cheaper equipment', category: 'strategy', tags: ['brand', 'voice', 'guidelines'], createdAt: now - 30*day },
  { id: uid(), title: 'Sofi learned: thumbnail A/B testing', content: 'Ran 5 thumbnail tests this month. Results:\n- Faces with expressions > no faces (65% higher CTR)\n- Yellow accent color outperforms blue for coffee content\n- Text overlay should be 3-5 words max\n- Contrast is king — dark bg + bright subject works best', category: 'learning', tags: ['thumbnails', 'testing', 'design'], createdAt: now - 8*day },
];

const SEED_EVENTS: CalendarEvent[] = [
  { id: uid(), title: 'Publish: Latte Art Tutorial', date: '2026-02-20', time: '14:00', type: 'content', createdAt: now },
  { id: uid(), title: 'Film: Budget Espresso Machines', date: '2026-02-19', time: '10:00', type: 'content', createdAt: now },
  { id: uid(), title: 'Weekly analytics review', date: '2026-02-21', time: '09:00', type: 'task', createdAt: now },
  { id: uid(), title: 'Instagram Reels batch', date: '2026-02-22', time: '11:00', type: 'content', createdAt: now },
  { id: uid(), title: 'Collab call with @CoffeeNerd', date: '2026-02-24', time: '15:00', type: 'deadline', createdAt: now },
];

const SEED_TEAM: TeamMember[] = [
  { id: uid(), name: 'Sofi', role: 'AI — Strategy & Content', type: 'ai', status: 'active', currentTask: 'Researching trending coffee recipes', accentColor: '#F7451F', createdAt: now },
  { id: uid(), name: 'Bodden', role: 'Human — Production & Strategy', type: 'human', status: 'active', currentTask: 'Editing latte art tutorial', accentColor: '#004AB6', createdAt: now },
];

function getOrSeed<T>(key: string, seed: T[]): T[] {
  if (typeof window === 'undefined') return seed;
  const stored = localStorage.getItem(key);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(key, JSON.stringify(seed));
  return seed;
}

function save<T>(key: string, data: T[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}

export const store = {
  tasks: {
    getAll: () => getOrSeed<Task>('mc_tasks', SEED_TASKS),
    save: (tasks: Task[]) => save('mc_tasks', tasks),
    add: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
      const tasks = store.tasks.getAll();
      const newTask = { ...task, id: uid(), createdAt: Date.now(), updatedAt: Date.now() };
      tasks.push(newTask);
      store.tasks.save(tasks);
      return newTask;
    },
    update: (id: string, updates: Partial<Task>) => {
      const tasks = store.tasks.getAll();
      const idx = tasks.findIndex(t => t.id === id);
      if (idx >= 0) { tasks[idx] = { ...tasks[idx], ...updates, updatedAt: Date.now() }; store.tasks.save(tasks); }
      return tasks;
    },
    delete: (id: string) => {
      const tasks = store.tasks.getAll().filter(t => t.id !== id);
      store.tasks.save(tasks);
      return tasks;
    },
  },
  content: {
    getAll: () => getOrSeed<Content>('mc_content', SEED_CONTENT),
    save: (content: Content[]) => save('mc_content', content),
    add: (item: Omit<Content, 'id' | 'createdAt' | 'updatedAt'>) => {
      const items = store.content.getAll();
      const newItem = { ...item, id: uid(), createdAt: Date.now(), updatedAt: Date.now() };
      items.push(newItem);
      store.content.save(items);
      return newItem;
    },
    update: (id: string, updates: Partial<Content>) => {
      const items = store.content.getAll();
      const idx = items.findIndex(c => c.id === id);
      if (idx >= 0) { items[idx] = { ...items[idx], ...updates, updatedAt: Date.now() }; store.content.save(items); }
      return items;
    },
    delete: (id: string) => {
      const items = store.content.getAll().filter(c => c.id !== id);
      store.content.save(items);
      return items;
    },
  },
  memories: {
    getAll: () => getOrSeed<Memory>('mc_memories', SEED_MEMORIES),
    save: (memories: Memory[]) => save('mc_memories', memories),
    add: (mem: Omit<Memory, 'id' | 'createdAt'>) => {
      const mems = store.memories.getAll();
      const newMem = { ...mem, id: uid(), createdAt: Date.now() };
      mems.push(newMem);
      store.memories.save(mems);
      return newMem;
    },
    delete: (id: string) => {
      const mems = store.memories.getAll().filter(m => m.id !== id);
      store.memories.save(mems);
      return mems;
    },
  },
  events: {
    getAll: () => getOrSeed<CalendarEvent>('mc_events', SEED_EVENTS),
    save: (events: CalendarEvent[]) => save('mc_events', events),
    add: (evt: Omit<CalendarEvent, 'id' | 'createdAt'>) => {
      const evts = store.events.getAll();
      const newEvt = { ...evt, id: uid(), createdAt: Date.now() };
      evts.push(newEvt);
      store.events.save(evts);
      return newEvt;
    },
    delete: (id: string) => {
      const evts = store.events.getAll().filter(e => e.id !== id);
      store.events.save(evts);
      return evts;
    },
  },
  team: {
    getAll: () => getOrSeed<TeamMember>('mc_team', SEED_TEAM),
    save: (team: TeamMember[]) => save('mc_team', team),
  },
  exportAll: () => JSON.stringify({
    tasks: store.tasks.getAll(),
    content: store.content.getAll(),
    memories: store.memories.getAll(),
    events: store.events.getAll(),
    team: store.team.getAll(),
  }, null, 2),
  importAll: (json: string) => {
    const data = JSON.parse(json);
    if (data.tasks) store.tasks.save(data.tasks);
    if (data.content) store.content.save(data.content);
    if (data.memories) store.memories.save(data.memories);
    if (data.events) store.events.save(data.events);
    if (data.team) store.team.save(data.team);
  },
};
