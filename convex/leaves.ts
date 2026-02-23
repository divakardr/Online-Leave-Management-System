import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const applyLeave = mutation({
  args: {
    studentId: v.id("students"),
    reason: v.string(),
    fromDate: v.string(),
    toDate: v.string(),
  },
  handler: async (ctx, args) => {
    const student = await ctx.db.get(args.studentId);
    if (!student) {
      throw new Error("Student not found");
    }

    const leaveId = await ctx.db.insert("leaves", {
      studentId: args.studentId,
      studentName: student.name,
      registrationNumber: student.registrationNumber,
      department: student.department,
      reason: args.reason,
      fromDate: args.fromDate,
      toDate: args.toDate,
      parentContact: student.parentNumber,
      status: "pending",
      appliedDate: new Date().toISOString().split('T')[0],
    });

    // Notify HOD
    await ctx.db.insert("notifications", {
      recipientType: "hod",
      recipientId: student.department,
      message: `New leave application from ${student.name} (${student.registrationNumber})`,
      leaveId,
      isRead: false,
    });

    return leaveId;
  },
});

export const getStudentLeaves = query({
  args: { studentId: v.id("students") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("leaves")
      .withIndex("by_student", (q) => q.eq("studentId", args.studentId))
      .order("desc")
      .collect();
  },
});

export const getPendingLeavesForHOD = query({
  args: { department: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("leaves")
      .withIndex("by_department", (q) => q.eq("department", args.department))
      .filter((q) => q.eq(q.field("status"), "pending"))
      .collect();
  },
});

export const hodApproveLeave = mutation({
  args: {
    leaveId: v.id("leaves"),
    hodRemark: v.string(),
  },
  handler: async (ctx, args) => {
    const leave = await ctx.db.get(args.leaveId);
    if (!leave) {
      throw new Error("Leave not found");
    }

    await ctx.db.patch(args.leaveId, {
      status: "hod_approved",
      hodRemark: args.hodRemark,
    });

    // Notify admin
    await ctx.db.insert("notifications", {
      recipientType: "admin",
      recipientId: "admin",
      message: `Leave application from ${leave.studentName} approved by HOD and forwarded for final approval`,
      leaveId: args.leaveId,
      isRead: false,
    });

    return { success: true };
  },
});

export const getHODApprovedLeaves = query({
  args: {},
  handler: async (ctx, args) => {
    return await ctx.db
      .query("leaves")
      .withIndex("by_status", (q) => q.eq("status", "hod_approved"))
      .collect();
  },
});

export const adminProcessLeave = mutation({
  args: {
    leaveId: v.id("leaves"),
    action: v.string(), // "approved" or "rejected"
    adminRemark: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const leave = await ctx.db.get(args.leaveId);
    if (!leave) {
      throw new Error("Leave not found");
    }

    await ctx.db.patch(args.leaveId, {
      status: args.action,
      adminRemark: args.adminRemark,
    });

    // Notify student
    const message = args.action === "approved" 
      ? `Your leave application has been approved`
      : `Your leave application has been rejected`;

    await ctx.db.insert("notifications", {
      recipientType: "student",
      recipientId: leave.studentId,
      message,
      leaveId: args.leaveId,
      isRead: false,
    });

    return { success: true };
  },
});
