import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const registerStudent = mutation({
  args: {
    name: v.string(),
    registrationNumber: v.string(),
    department: v.string(),
    mobileNumber: v.string(),
    parentNumber: v.string(),
    email: v.string(),
    nativeAddress: v.string(),
    password: v.string(),
  },
  handler: async (ctx, args) => {
    // Check if student already exists
    const existingByEmail = await ctx.db
      .query("students")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();
    
    if (existingByEmail) {
      throw new Error("Student with this email already exists");
    }

    const existingByReg = await ctx.db
      .query("students")
      .withIndex("by_registration", (q) => q.eq("registrationNumber", args.registrationNumber))
      .first();
    
    if (existingByReg) {
      throw new Error("Student with this registration number already exists");
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Store OTP for email
    await ctx.db.insert("otpVerifications", {
      identifier: args.email,
      otp,
      type: "registration",
      expiresAt,
      isUsed: false,
    });

    // Store OTP for mobile
    await ctx.db.insert("otpVerifications", {
      identifier: args.mobileNumber,
      otp,
      type: "registration",
      expiresAt,
      isUsed: false,
    });

    // Create student record (unverified)
    const studentId = await ctx.db.insert("students", {
      ...args,
      isVerified: false,
    });

    return { studentId, otp }; // In real app, don't return OTP
  },
});

export const verifyRegistrationOTP = mutation({
  args: {
    identifier: v.string(),
    otp: v.string(),
  },
  handler: async (ctx, args) => {
    const otpRecord = await ctx.db
      .query("otpVerifications")
      .withIndex("by_identifier", (q) => q.eq("identifier", args.identifier))
      .filter((q) => q.and(
        q.eq(q.field("otp"), args.otp),
        q.eq(q.field("type"), "registration"),
        q.eq(q.field("isUsed"), false)
      ))
      .first();

    if (!otpRecord) {
      throw new Error("Invalid OTP");
    }

    if (otpRecord.expiresAt < Date.now()) {
      throw new Error("OTP has expired");
    }

    // Mark OTP as used
    await ctx.db.patch(otpRecord._id, { isUsed: true });

    // Find and verify student
    const student = await ctx.db
      .query("students")
      .withIndex("by_email", (q) => q.eq("email", args.identifier))
      .first() || 
      await ctx.db
        .query("students")
        .withIndex("by_registration", (q) => q.eq("registrationNumber", args.identifier))
        .first();

    if (student) {
      await ctx.db.patch(student._id, { isVerified: true });
    }

    return { success: true };
  },
});

export const loginStudent = mutation({
  args: {
    identifier: v.string(), // email or registration number
    password: v.string(),
  },
  handler: async (ctx, args) => {
    // Find student by email or registration number
    const student = await ctx.db
      .query("students")
      .withIndex("by_email", (q) => q.eq("email", args.identifier))
      .first() || 
      await ctx.db
        .query("students")
        .withIndex("by_registration", (q) => q.eq("registrationNumber", args.identifier))
        .first();

    if (!student || student.password !== args.password) {
      throw new Error("Invalid credentials");
    }

    if (!student.isVerified) {
      throw new Error("Please verify your account first");
    }

    // Generate login OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes

    await ctx.db.insert("otpVerifications", {
      identifier: student.email,
      otp,
      type: "login",
      expiresAt,
      isUsed: false,
    });

    return { studentId: student._id, otp }; // In real app, don't return OTP
  },
});

export const verifyLoginOTP = mutation({
  args: {
    studentId: v.id("students"),
    otp: v.string(),
  },
  handler: async (ctx, args) => {
    const student = await ctx.db.get(args.studentId);
    if (!student) {
      throw new Error("Student not found");
    }

    const otpRecord = await ctx.db
      .query("otpVerifications")
      .withIndex("by_identifier", (q) => q.eq("identifier", student.email))
      .filter((q) => q.and(
        q.eq(q.field("otp"), args.otp),
        q.eq(q.field("type"), "login"),
        q.eq(q.field("isUsed"), false)
      ))
      .first();

    if (!otpRecord) {
      throw new Error("Invalid OTP");
    }

    if (otpRecord.expiresAt < Date.now()) {
      throw new Error("OTP has expired");
    }

    // Mark OTP as used
    await ctx.db.patch(otpRecord._id, { isUsed: true });

    return { student };
  },
});

export const getStudent = query({
  args: { studentId: v.id("students") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.studentId);
  },
});
