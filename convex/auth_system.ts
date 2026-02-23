import { v } from "convex/values";
import { query, mutation } from "./_generated/server";



export const loginHOD = mutation({
  args: {
    username: v.string(),
    password: v.string(),
  },
  handler: async (ctx, args) => {
    const hod = await ctx.db
      .query("hods")
      .withIndex("by_username", (q) => q.eq("username", args.username))
      .first();

    if (!hod || hod.password !== args.password) {
      throw new Error("Invalid credentials");
    }

    return { hod };
  },
});

export const loginAdmin = mutation({
  args: {
    username: v.string(),
    password: v.string(),
  },
  handler: async (ctx, args) => {
    const admin = await ctx.db
      .query("admin")
      .withIndex("by_username", (q) => q.eq("username", args.username))
      .first();

    if (!admin || admin.password !== args.password) {
      throw new Error("Invalid credentials");
    }

    return { admin };
  },
});

// Initialize default HODs and admin
export const initializeSystem = mutation({
  args: {},
  handler: async (ctx, args) => {
    // Check if already initialized
    const existingAdmin = await ctx.db.query("admin").first();
    if (existingAdmin) {
      return { message: "System already initialized" };
    }

    // Create admin
    await ctx.db.insert("admin", {
      username: "admin",
      password: "admin123",
      name: "System Administrator",
    });

    // Create HODs for each department
    
    // CSE HOD
await ctx.db.insert("hods", {
  username: "hod_cse",
  password: "cse123",
  department: "CSE",
  name: "HOD of CSE",
});

// CYBER HOD
await ctx.db.insert("hods", {
  username: "hod_cyber",
  password: "cyber123",
  department: "CYBER",
  name: "HOD of CYBER",
});

// ECE HOD
await ctx.db.insert("hods", {
  username: "hod_ece",
  password: "ece123",
  department: "ECE",
  name: "HOD of ECE",
});

// EEE HOD
await ctx.db.insert("hods", {
  username: "hod_eee",
  password: "eee123",
  department: "EEE",
  name: "HOD of EEE",
});

// AI & DS HOD
await ctx.db.insert("hods", {
  username: "hod_aids",
  password: "aids123",
  department: "AI&DS",
  name: "HOD of AI & DS",
});

// MECH HOD
await ctx.db.insert("hods", {
  username: "hod_mech",
  password: "mech123",
  department: "MECH",
  name: "HOD of MECH",
});

    // Create staff data
      const staffData = [
        // CYBER STAFF
     {
  contact: "9600620594",
  department: "CYBER",
  image: "/staff/Shan.jpg",
  name: "Dr. Shanmuganathan Sundar",
  position: "Assistant Professor",
},
{
  contact: "7708316762",
  department: "CYBER",
  image: "/staff/jag.jpg",
  name: "Dr. Jagadeesh Nagappan",
  position: "Professor",
},




];

    

    for (const staff of staffData) {
      await ctx.db.insert("staff", staff);
    }

    return { message: "System initialized successfully" };
  },
});
