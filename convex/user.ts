import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const CreateNewUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
  },
  handler: async (ctx, args) => {
    // Check if user already exists
    const existingUser = await ctx.db
      .query("UserTable")
      .filter((q) => q.eq(q.field("email"), args.email))
      .first();

    if (existingUser) {
      return existingUser;
    }

    // Insert new user
    const userData = {
      name: args.name,
      email: args.email,
      token: 50000,
    };
    const userId = await ctx.db.insert("UserTable", userData);
    return { _id: userId, ...userData };
  },
});
