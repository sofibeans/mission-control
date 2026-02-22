import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  tasks: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    status: v.union(v.literal("todo"), v.literal("in_progress"), v.literal("review"), v.literal("done")),
    assignee: v.union(v.literal("bodden"), v.literal("sofi")),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    category: v.union(v.literal("content"), v.literal("research"), v.literal("technical"), v.literal("strategy"), v.literal("admin")),
    dueDate: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }),
  content: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    stage: v.union(v.literal("idea"), v.literal("research"), v.literal("script"), v.literal("thumbnail"), v.literal("filming"), v.literal("editing"), v.literal("published")),
    assignee: v.union(v.literal("bodden"), v.literal("sofi")),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    createdAt: v.number(),
    updatedAt: v.number(),
  }),
  memories: defineTable({
    title: v.string(),
    content: v.string(),
    category: v.union(v.literal("learning"), v.literal("decision"), v.literal("research"), v.literal("personal"), v.literal("strategy")),
    tags: v.array(v.string()),
    createdAt: v.number(),
  }),
  events: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    date: v.string(),
    time: v.optional(v.string()),
    type: v.union(v.literal("content"), v.literal("task"), v.literal("cron"), v.literal("deadline")),
    createdAt: v.number(),
  }),
  team: defineTable({
    name: v.string(),
    role: v.string(),
    type: v.union(v.literal("human"), v.literal("ai")),
    status: v.union(v.literal("active"), v.literal("idle")),
    currentTask: v.optional(v.string()),
    accentColor: v.string(),
    createdAt: v.number(),
  }),
});
