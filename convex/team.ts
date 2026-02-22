import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({ args: {}, handler: async (ctx) => ctx.db.query("team").collect() });

export const add = mutation({
  args: {
    name: v.string(),
    role: v.string(),
    type: v.union(v.literal("human"), v.literal("ai")),
    status: v.union(v.literal("active"), v.literal("idle")),
    currentTask: v.optional(v.string()),
    accentColor: v.string(),
  },
  handler: async (ctx, args) => {
    return ctx.db.insert("team", { ...args, createdAt: Date.now() });
  },
});

export const update = mutation({
  args: {
    id: v.id("team"),
    status: v.optional(v.union(v.literal("active"), v.literal("idle"))),
    currentTask: v.optional(v.string()),
  },
  handler: async (ctx, { id, ...updates }) => {
    const filtered = Object.fromEntries(Object.entries(updates).filter(([, v]) => v !== undefined));
    await ctx.db.patch(id, filtered);
  },
});
