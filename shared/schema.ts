import { pgTable, text, serial, integer, boolean, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const tools = pgTable("tools", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  fullDescription: text("full_description"),
  category: text("category").notNull(),
  aiType: text("ai_type").notNull(), // 'generative', 'agentic', 'agents', 'traditional'
  website: text("website").notNull(),
  pricing: text("pricing").notNull(), // 'free', 'freemium', 'paid'
  rating: real("rating").default(0),
  users: text("users"), // e.g., "50K+ users"
  apiAvailable: boolean("api_available").default(false),
  founded: text("founded"),
  submitterName: text("submitter_name"),
  dailyFreeLimit: text("daily_free_limit"), // e.g., "25 images/day", "10,000 words/day", "No daily limit"
  logoUrl: text("logo_url"), // Company logo URL
});

export const insertToolSchema = createInsertSchema(tools).omit({
  id: true,
  rating: true,
  users: true,
  founded: true,
});

export type InsertTool = z.infer<typeof insertToolSchema>;
export type Tool = typeof tools.$inferSelect;

// Category enum for type safety
export const categories = [
  "writing",
  "design", 
  "development",
  "productivity",
  "video",
  "business",
  "health",
  "audio",
  "research",
  "automation",
  "legal",
  "marketing"
] as const;

export type Category = typeof categories[number];

// AI Type enum for hierarchical categorization
export const aiTypes = [
  "generative",
  "agentic", 
  "agents",
  "traditional"
] as const;

export type AIType = typeof aiTypes[number];

// Pricing enum for type safety
export const pricingModels = ["free", "freemium", "paid"] as const;
export type PricingModel = typeof pricingModels[number];
