import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const categories = pgTable("categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name_ru: text("name_ru").notNull(),
  name_uz: text("name_uz").notNull(),
  description_ru: text("description_ru"),
  description_uz: text("description_uz"),
  image: text("image"),
  productCount: integer("product_count").default(0),
  parentId: varchar("parent_id").references(() => categories.id),
});

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name_ru: text("name_ru").notNull(),
  name_uz: text("name_uz").notNull(),
  description_ru: text("description_ru"),
  description_uz: text("description_uz"),
  price: integer("price").notNull(),
  discountPrice: integer("discount_price"),
  brand: text("brand"),
  status: text("status").default("in_stock"), // in_stock, out_of_stock, on_order
  images: text("images").array().default([]),
  specifications: text("specifications"), // JSON string
  categoryId: varchar("category_id").references(() => categories.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  productId: varchar("product_id").references(() => products.id),
  message: text("message"),
  status: text("status").default("new"), // new, in_progress, completed
  createdAt: timestamp("created_at").defaultNow(),
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").default("user"), // admin, user
});

// Insert schemas
export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
  productCount: true,
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({
  id: true,
  createdAt: true,
  status: true,
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  role: true,
});

// Types
export type Category = typeof categories.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Inquiry = typeof inquiries.$inferSelect;
export type User = typeof users.$inferSelect;

export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
