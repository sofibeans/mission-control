import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({ args: {}, handler: async (ctx) => ctx.db.query("tasks").collect() });

export const add = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    status: v.union(v.literal("todo"), v.literal("in_progress"), v.literal("review"), v.literal("done")),
    assignee: v.union(v.literal("bodden"), v.literal("sofi")),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    category: v.union(v.literal("content"), v.literal("research"), v.literal("technical"), v.literal("strategy"), v.literal("admin")),
    dueDate: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return ctx.db.insert("tasks", { ...args, createdAt: Date.now(), updatedAt: Date.now() });
  },
});

export const update = mutation({
  args: {
    id: v.id("tasks"),
    status: v.optional(v.union(v.literal("todo"), v.literal("in_progress"), v.literal("review"), v.literal("done"))),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    assignee: v.optional(v.union(v.literal("bodden"), v.literal("sofi"))),
    priority: v.optional(v.union(v.literal("low"), v.literal("medium"), v.literal("high"))),
    category: v.optional(v.union(v.literal("content"), v.literal("research"), v.literal("technical"), v.literal("strategy"), v.literal("admin"))),
    dueDate: v.optional(v.string()),
  },
  handler: async (ctx, { id, ...updates }) => {
    const filtered = Object.fromEntries(Object.entries(updates).filter(([, v]) => v !== undefined));
    await ctx.db.patch(id, { ...filtered, updatedAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id("tasks") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});
