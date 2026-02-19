# HappyBeans Mission Control — Build Spec

## Overview
Build a Mission Control dashboard for a YouTube/Instagram content creator (Liz HappyBeans — coffee/home barista niche). This is a NextJS app with Convex database. The app should be beautiful, dark-themed, and feel premium.

## Brand Colors
- Blue: #004AB6
- Yellow: #FBDC01
- Red: #F7451F
- Brown: #4F3017
- Light Blue: #9DBCE2
- Use dark background (#0f0f0f or similar) with these as accents

## Tech Stack
- NextJS 15 (App Router) — already scaffolded
- Convex — already installed (`npm install convex` done)
- Tailwind CSS — already configured
- TypeScript

## Convex Setup
- Run `npx convex init` to initialize
- Create schema in `convex/schema.ts`
- Create all necessary Convex functions (queries, mutations)
- Set up ConvexProvider in the app layout

## Pages to Build

### 1. Dashboard Home (`/`)
- Overview cards showing:
  - Active tasks count
  - Content in pipeline (by stage)
  - Upcoming scheduled tasks (next 24h)
  - Recent memory entries
- Clean grid layout, dark theme

### 2. Content Pipeline (`/pipeline`)
- Kanban board with columns: **Idea → Research → Script → Thumbnail → Filming → Editing → Published**
- Each card shows: title, description, assigned to (Bodden or Sofi), created date, priority (low/med/high)
- Drag and drop between columns (use native HTML drag/drop or a lightweight lib)
- Click card to expand/edit with full details
- Add new content button
- Filter by assignee, priority
- Color-coded priority badges

### 3. Tasks Board (`/tasks`)
- Kanban: **To Do → In Progress → Review → Done**
- Each task: title, description, assignee (Bodden/Sofi), due date, priority, category
- Categories: Content, Research, Technical, Strategy, Admin
- Similar drag/drop as pipeline
- Quick-add task input at top

### 4. Calendar (`/calendar`)
- Monthly calendar view
- Shows scheduled tasks, content deadlines, cron jobs
- Color-coded by type (content=blue, task=yellow, cron=red)
- Click day to see details
- Simple but functional

### 5. Memory (`/memory`)
- List of memory entries with search
- Each entry: title, content (markdown rendered), date, category, tags
- Full-text search bar at top
- Filter by category/tags
- Click to expand full content
- Categories: Learning, Decision, Research, Personal, Strategy

### 6. Team (`/team`)
- Card grid showing team members
- Sofi (AI - Strategy & Content) — fox avatar, orange accent
- Bodden (Human - Production & Strategy) — blue accent
- Future sub-agents placeholder
- Each card: name, role, current task, status (active/idle), recent activity

## Convex Schema

```typescript
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  tasks: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    status: v.string(), // todo, in_progress, review, done
    assignee: v.string(), // bodden, sofi
    priority: v.string(), // low, medium, high
    category: v.string(), // content, research, technical, strategy, admin
    dueDate: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }),

  content: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    stage: v.string(), // idea, research, script, thumbnail, filming, editing, published
    assignee: v.string(),
    priority: v.string(),
    scriptContent: v.optional(v.string()),
    thumbnailUrl: v.optional(v.string()),
    publishUrl: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }),

  memories: defineTable({
    title: v.string(),
    content: v.string(),
    category: v.string(), // learning, decision, research, personal, strategy
    tags: v.array(v.string()),
    createdAt: v.number(),
  }).searchIndex("search_content", {
    searchField: "content",
    filterFields: ["category"],
  }).searchIndex("search_title", {
    searchField: "title",
    filterFields: ["category"],
  }),

  calendarEvents: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    date: v.string(), // YYYY-MM-DD
    time: v.optional(v.string()), // HH:MM
    type: v.string(), // content, task, cron, deadline
    linkedId: v.optional(v.id("tasks")),
    createdAt: v.number(),
  }),

  teamMembers: defineTable({
    name: v.string(),
    role: v.string(),
    type: v.string(), // human, ai
    status: v.string(), // active, idle
    currentTask: v.optional(v.string()),
    avatar: v.optional(v.string()),
    accentColor: v.string(),
    createdAt: v.number(),
  }),
});
```

## UI Components Needed
- Sidebar navigation (collapsible, with icons)
- Kanban board (reusable for tasks + pipeline)
- Card component (expandable)
- Modal for editing items
- Search bar with live filtering
- Calendar grid
- Stats cards for dashboard
- Priority badges (color coded)
- Assignee avatars

## Design Notes
- Dark mode only (dark bg, light text)
- Rounded corners, subtle shadows
- HappyBeans branding in header/sidebar
- Smooth transitions/animations
- Responsive (works on mobile too)
- Use Lucide icons (already available with Next)

## Seed Data
After building, seed with sample data:
- 5 content items across different pipeline stages
- 8 tasks across different statuses
- 3 calendar events
- 2 team members (Sofi + Bodden)
- 5 memory entries

## Important
- Make sure `npx convex dev` works (may need to create a Convex project)
- The app should work locally with `npm run dev` + `npx convex dev`
- All Convex functions should be in `convex/` directory
- Use `ConvexProvider` in the root layout
- Install any additional packages needed (lucide-react, etc.)
- DO NOT use any drag-and-drop library — implement with native HTML5 drag and drop API
- Commit all changes to git when done
