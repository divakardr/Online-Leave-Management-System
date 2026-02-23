import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  students: defineTable({
    name: v.string(),
    registrationNumber: v.string(),
    department: v.string(),
    mobileNumber: v.string(),
    parentNumber: v.string(),
    email: v.string(),
    nativeAddress: v.string(),
    password: v.string(),
    isVerified: v.boolean(),
  })
    .index("by_email", ["email"])
    .index("by_registration", ["registrationNumber"]),

  hods: defineTable({
    username: v.string(),
    password: v.string(),
    department: v.string(),
    name: v.string(),
  })
    .index("by_username", ["username"])
    .index("by_department", ["department"]),

  admin: defineTable({
    username: v.string(),
    password: v.string(),
    name: v.string(),
  }).index("by_username", ["username"]),

  leaves: defineTable({
    studentId: v.id("students"),
    studentName: v.string(),
    registrationNumber: v.string(),
    department: v.string(),
    reason: v.string(),
    fromDate: v.string(),
    toDate: v.string(),
    parentContact: v.string(),
    status: v.string(), // "pending", "hod_approved", "approved", "rejected"
    hodRemark: v.optional(v.string()),
    adminRemark: v.optional(v.string()),
    appliedDate: v.string(),
  })
    .index("by_student", ["studentId"])
    .index("by_status", ["status"])
    .index("by_department", ["department"]),

  otpVerifications: defineTable({
    identifier: v.string(), // email or mobile
    otp: v.string(),
    type: v.string(), // "registration" or "login"
    expiresAt: v.number(),
    isUsed: v.boolean(),
  }).index("by_identifier", ["identifier"]),

  staff: defineTable({
    name: v.string(),
    department: v.string(),
    contact: v.string(),
    position: v.string(),
    image: v.optional(v.string()),

  }).index("by_department", ["department"]),

  notifications: defineTable({
    recipientType: v.string(), // "student", "hod", "admin"
    recipientId: v.string(),
    message: v.string(),
    leaveId: v.optional(v.id("leaves")),
    isRead: v.boolean(),
  }).index("by_recipient", ["recipientType", "recipientId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
