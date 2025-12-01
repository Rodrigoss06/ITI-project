import { z } from "zod"

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

export const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  role: z.enum(["USER", "CREATOR"]),
})

export const createProjectSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(100),
  description: z.string().min(20, "Description must be at least 20 characters"),
  goalAmount: z.number().min(1000, "Goal amount must be at least $1,000"),
  duration: z.number().min(7, "Duration must be at least 7 days").max(365),
  roi: z.number().min(1, "ROI must be at least 1%").max(100),
  location: z.string().min(2),
  category: z.string().min(2),
})

export const investmentSchema = z.object({
  amount: z.number().min(100, "Minimum investment is $100"),
})

export const profileUpdateSchema = z.object({
  firstName: z.string().min(2).optional(),
  lastName: z.string().min(2).optional(),
  bio: z.string().max(500).optional(),
  phone: z.string().optional(),
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type CreateProjectInput = z.infer<typeof createProjectSchema>
export type InvestmentInput = z.infer<typeof investmentSchema>
export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>
