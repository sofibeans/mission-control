import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({ args: {}, handler: async (ctx) => ctx.db.query("events").collect() });

export const add = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    date: v.string(),
    time: v.optional(v.string()),
    type: v.union(v.literal("content"), v.literal("task"), v.literal("cron"), v.literal("deadline")),
  },
  handler: async (ctx, args) => {
    return ctx.db.insert("events", { ...args, createdAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id("events") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});
