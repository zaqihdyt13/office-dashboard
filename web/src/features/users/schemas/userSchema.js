
import { z } from "zod";

const permissions = [
  "dashboard.charts",
  "dashboard.table",
  "component-library.view",
  "users.manage",
];

export const createUserSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must not exceed 100 characters"),

  email: z.string().trim().email("Invalid email format").max(150, "Email must not exceed 150 characters"),

  password: z.string().min(8, "Password must be at least 8 characters"),

  permissions: z.array(z.enum(permissions)).default([]),

  officeIds: z.array(z.string().uuid("Invalid office ID")).default([]),
});

export const editUserSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must not exceed 100 characters"),

  email: z.string().trim().email("Invalid email format").max(150, "Email must not exceed 150 characters"),

  password: z.string().refine((value) => value === "" || value.length >= 8, "Password must be at least 8 characters"),

  permissions: z.array(z.enum(permissions)).default([]),
  
  officeIds: z.array(z.string().uuid("Invalid office ID")).default([]),
});
