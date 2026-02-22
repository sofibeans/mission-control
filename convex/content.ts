import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({ args: {}, handler: async (ctx) => ctx.db.query("content").collect() });

export const add = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    stage: v.union(v.literal("idea"), v.literal("research"), v.literal("script"), v.literal("thumbnail"), v.literal("filming"), v.literal("editing"), v.literal("published")),
    assignee: v.union(v.literal("bodden"), v.literal("sofi")),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
  },
  handler: async (ctx, args) => {
    return ctx.db.insert("content", { ...args, createdAt: Date.now(), updatedAt: Date.now() });
  },
});

export const update = mutation({
  args: {
    id: v.id("content"),
    stage: v.optional(v.union(v.literal("idea"), v.literal("research"), v.literal("script"), v.literal("thumbnail"), v.literal("filming"), v.literal("editing"), v.literal("published"))),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    assignee: v.optional(v.union(v.literal("bodden"), v.literal("sofi"))),
    priority: v.optional(v.union(v.literal("low"), v.literal("medium"), v.literal("high"))),
  },
  handler: async (ctx, { id, ...updates }) => {
    const filtered = Object.fromEntries(Object.entries(updates).filter(([, v]) => v !== undefined));
    await ctx.db.patch(id, { ...filtered, updatedAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id("content") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});
