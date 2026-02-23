import { v } from "convex/values";
import { query } from "./_generated/server";

export const getStaffByDepartment = query({
  args: { department: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("staff")
      .withIndex("by_department", (q) => q.eq("department", args.department))
      .collect();
  },
});

export const getAllStaff = query({
  args: {},
  handler: async (ctx, args) => {
    return await ctx.db.query("staff").collect();
  },
});
