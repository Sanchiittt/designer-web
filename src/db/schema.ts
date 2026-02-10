/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
// ===== 1. UPDATED SCHEMA (schema.ts) =====
import { InferModel } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from "drizzle-orm/pg-core";

// ===== ENUMS =====
export const UserRole = pgEnum("user_role", ["ADMIN", "USER"]);
export const ProjectStatus = pgEnum("project_status", ["DRAFT", "PUBLISHED", "ARCHIVED"]);
export const ProjectCategory = pgEnum("project_category", [
  "APARTMENT", "HOUSE", "VILLA", "TOWNHOUSE", "PENTHOUSE", "COMMERCIAL", "OTHER"
]);


// ===== USERS =====
export const UsersTable = pgTable(
  "users",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    emailVerified: timestamp("email_verified", { mode: "date" }),
    password: text("password").notNull(),
    phone: text("phone"),
    phoneVerified: timestamp("phone_verified", { mode: "date" }),
    role: UserRole("role").default("USER").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("users_email_key").on(table.email),
    index("users_name_email_phone_idx").on(table.name, table.email, table.phone),
  ]
);


// ===== PROJECTS (Main Table) =====
export const ProjectsTable = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey().notNull(),

  // Required fields
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  featuredImage: text("featured_image").notNull(), // Main thumbnail for homepage

  // Arrays stored as JSON
  images: jsonb("images").default([]).notNull(), // Array of image URLs
  furniture: jsonb("furniture").default([]).notNull(), // Array of furniture names

  // Optional fields
  photographer: text("photographer"),
  stylist: text("stylist"),
  location: text("location"),
  category: ProjectCategory("category").default("APARTMENT"),
  fullDescription: text("full_description"),

  // Status & visibility
  status: ProjectStatus("status").default("DRAFT").notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  featuredOrder: integer("featured_order"),

  // Admin tracking
  createdBy: uuid("created_by").references(() => UsersTable.id).notNull(),

  // Timestamps
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  publishedAt: timestamp("published_at"),
}, (table) => [
  index("projects_slug_idx").on(table.slug),
  index("projects_status_idx").on(table.status),
  index("projects_featured_idx").on(table.isFeatured),
  index("projects_created_by_idx").on(table.createdBy),
]);

export const ProjectImagesTable = pgTable("project_images", {
  id: uuid("id").defaultRandom().primaryKey().notNull(),
  projectId: uuid("project_id").references(() => ProjectsTable.id, { onDelete: "cascade" }).notNull(),
  url: text("url").notNull(),
  altText: text("alt_text"),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => [
  index("project_images_project_idx").on(table.projectId),
  index("project_images_order_idx").on(table.order),
]);


export type User = InferModel<typeof UsersTable>;
export type NewUser = InferModel<typeof UsersTable, "insert">;





// ===== AUTH TABLES (keeping existing) =====
export const EmailVerificationTokenTable = pgTable(
  "email_verification_tokens",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    email: text("email").notNull(),
    token: uuid("token").notNull(),
    expiresAt: timestamp("expires_at", { mode: "date" }).notNull(),
  },
  (table) => [
    uniqueIndex("email_verification_tokens_email_token_key").on(table.email, table.token),
    uniqueIndex("email_verification_tokens_token_key").on(table.token),
  ]
);

export const PhoneVerificationTable = pgTable(
  "phone_verification_tokens",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    phone: text("phone").notNull(),
    otp: text("otp").notNull(),
    expiresAt: timestamp("expires_at", { mode: "date" }).notNull(),
  },
  (table) => [
    uniqueIndex("phone_verification_tokens_phone_otp_key").on(table.phone, table.otp),
    uniqueIndex("phone_verification_tokens_otp_key").on(table.otp),
  ]
);

export const PasswordResetTokenTable = pgTable(
  "password_reset_tokens",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    email: text("email").notNull(),
    token: uuid("token").notNull(),
    expiresAt: timestamp("expires_at", { mode: "date" }).notNull(),
  },
  (table) => [
    uniqueIndex("password_reset_tokens_email_token_key").on(table.email, table.token),
    uniqueIndex("password_reset_tokens_token_key").on(table.token),
  ]
);


export type Project = InferModel<typeof ProjectsTable>;
export type NewProject = InferModel<typeof ProjectsTable, "insert">;

export type ProjectImage = InferModel<typeof ProjectImagesTable>;
export type NewProjectImage = InferModel<typeof ProjectImagesTable, "insert">;


