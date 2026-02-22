import { mutation } from "./_generated/server";

const now = Date.now();
const day = 86400000;

export const seedAll = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if already seeded
    const existing = await ctx.db.query("team").first();
    if (existing) return "already seeded";

    // Tasks
    const tasks = [
      { title: 'Research trending coffee recipes', description: 'Look into viral TikTok coffee trends for Q1', status: 'in_progress' as const, assignee: 'sofi' as const, priority: 'high' as const, category: 'research' as const, dueDate: '2026-02-20', createdAt: now - 2*day, updatedAt: now },
      { title: 'Edit latte art tutorial video', description: 'Final cut with color grading and music', status: 'in_progress' as const, assignee: 'bodden' as const, priority: 'high' as const, category: 'content' as const, dueDate: '2026-02-19', createdAt: now - 3*day, updatedAt: now },
      { title: 'Update brand guidelines doc', description: 'Add new color palette and font choices', status: 'todo' as const, assignee: 'sofi' as const, priority: 'medium' as const, category: 'admin' as const, dueDate: '2026-02-25', createdAt: now - day, updatedAt: now },
      { title: 'Plan collaboration with @CoffeeNerd', description: 'DM sent, waiting for reply. Prepare collab pitch deck.', status: 'review' as const, assignee: 'bodden' as const, priority: 'medium' as const, category: 'strategy' as const, createdAt: now - 5*day, updatedAt: now },
      { title: 'Set up Instagram Reels scheduler', description: 'Configure auto-posting for best engagement times', status: 'todo' as const, assignee: 'sofi' as const, priority: 'low' as const, category: 'technical' as const, dueDate: '2026-02-28', createdAt: now - day, updatedAt: now },
      { title: 'Write script for espresso basics', description: 'Beginner-friendly script covering grind, dose, yield', status: 'todo' as const, assignee: 'sofi' as const, priority: 'high' as const, category: 'content' as const, dueDate: '2026-02-22', createdAt: now, updatedAt: now },
      { title: 'Order new coffee beans for tasting', description: 'Ethiopian Yirgacheffe + Colombian Huila samples', status: 'done' as const, assignee: 'bodden' as const, priority: 'low' as const, category: 'admin' as const, createdAt: now - 7*day, updatedAt: now - 2*day },
      { title: 'Analyze last month YouTube analytics', description: 'Pull retention, CTR, and subscriber growth data', status: 'done' as const, assignee: 'sofi' as const, priority: 'medium' as const, category: 'strategy' as const, createdAt: now - 10*day, updatedAt: now - 3*day },
    ];
    for (const t of tasks) await ctx.db.insert("tasks", t);

    // Content
    const content = [
      { title: '☕ Top 5 Budget Espresso Machines 2026', description: 'Comparison video with hands-on testing of each machine under $300', stage: 'filming' as const, assignee: 'bodden' as const, priority: 'high' as const, createdAt: now - 10*day, updatedAt: now },
      { title: '🎨 Latte Art for Beginners', description: 'Step-by-step tutorial from basic heart to rosetta', stage: 'editing' as const, assignee: 'bodden' as const, priority: 'high' as const, createdAt: now - 14*day, updatedAt: now },
      { title: '🌍 Ethiopian vs Colombian Coffee', description: 'Taste test and origin story comparison', stage: 'script' as const, assignee: 'sofi' as const, priority: 'medium' as const, createdAt: now - 5*day, updatedAt: now },
      { title: '💡 Cold Brew Hacks Nobody Talks About', description: 'Unique cold brew techniques: nitrogen infusion, flash chill, etc.', stage: 'idea' as const, assignee: 'sofi' as const, priority: 'low' as const, createdAt: now - 2*day, updatedAt: now },
      { title: '🏠 My Home Coffee Setup Tour 2026', description: 'Updated setup tour showing new equipment and workflow', stage: 'published' as const, assignee: 'bodden' as const, priority: 'medium' as const, createdAt: now - 30*day, updatedAt: now - 15*day },
    ];
    for (const c of content) await ctx.db.insert("content", c);

    // Memories
    const memories = [
      { title: 'Best posting times discovered', content: 'After analyzing 3 months of data:\n- **YouTube:** Tuesday & Thursday 2pm EST\n- **Instagram Reels:** Mon/Wed/Fri 11am EST\n- **Shorts:** Daily 6pm EST\n\nEngagement drops 40% on weekends.', category: 'learning' as const, tags: ['analytics', 'scheduling', 'youtube', 'instagram'], createdAt: now - 5*day },
      { title: 'Decision: Focus on espresso content', content: 'Espresso-related videos get 2.3x more views than pour-over content. Shifting 70% of content calendar to espresso/milk-based drinks. Keep pour-over as monthly "chill" series.', category: 'decision' as const, tags: ['content-strategy', 'espresso', 'analytics'], createdAt: now - 12*day },
      { title: 'Competitor analysis: James Hoffmann style', content: 'Key takeaways from studying top coffee YouTubers:\n- Long-form educational content performs best\n- Personality-driven thumbnails > product shots\n- Comment engagement within first 2 hours is critical\n- Behind-the-scenes content builds loyalty', category: 'research' as const, tags: ['competitors', 'youtube', 'strategy'], createdAt: now - 20*day },
      { title: 'Brand voice guidelines', content: 'HappyBeans tone:\n- **Warm & approachable** — like a friend showing you their hobby\n- **Educational but not pretentious** — explain without gatekeeping\n- **Enthusiastic** — genuine excitement about coffee\n- Avoid: jargon without explanation, elitist language, negativity about cheaper equipment', category: 'strategy' as const, tags: ['brand', 'voice', 'guidelines'], createdAt: now - 30*day },
      { title: 'Sofi learned: thumbnail A/B testing', content: 'Ran 5 thumbnail tests this month. Results:\n- Faces with expressions > no faces (65% higher CTR)\n- Yellow accent color outperforms blue for coffee content\n- Text overlay should be 3-5 words max\n- Contrast is king — dark bg + bright subject works best', category: 'learning' as const, tags: ['thumbnails', 'testing', 'design'], createdAt: now - 8*day },
    ];
    for (const m of memories) await ctx.db.insert("memories", m);

    // Events
    const events = [
      { title: 'Publish: Latte Art Tutorial', date: '2026-02-20', time: '14:00', type: 'content' as const, createdAt: now },
      { title: 'Film: Budget Espresso Machines', date: '2026-02-19', time: '10:00', type: 'content' as const, createdAt: now },
      { title: 'Weekly analytics review', date: '2026-02-21', time: '09:00', type: 'task' as const, createdAt: now },
      { title: 'Instagram Reels batch', date: '2026-02-22', time: '11:00', type: 'content' as const, createdAt: now },
      { title: 'Collab call with @CoffeeNerd', date: '2026-02-24', time: '15:00', type: 'deadline' as const, createdAt: now },
    ];
    for (const e of events) await ctx.db.insert("events", e);

    // Team
    await ctx.db.insert("team", { name: 'Sofi', role: 'AI — Strategy & Content', type: 'ai', status: 'active', currentTask: 'Researching trending coffee recipes', accentColor: '#F7451F', createdAt: now });
    await ctx.db.insert("team", { name: 'Bodden', role: 'Human — Production & Strategy', type: 'human', status: 'active', currentTask: 'Editing latte art tutorial', accentColor: '#004AB6', createdAt: now });

    return "seeded";
  },
});
