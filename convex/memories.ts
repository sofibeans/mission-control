import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({ args: {}, handler: async (ctx) => ctx.db.query("memories").collect() });

export const add = mutation({
  args: {
    title: v.string(),
    content: v.string(),
    category: v.union(v.literal("learning"), v.literal("decision"), v.literal("research"), v.literal("personal"), v.literal("strategy")),
    tags: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    return ctx.db.insert("memories", { ...args, createdAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id("memories") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});
