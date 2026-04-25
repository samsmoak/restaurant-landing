import { z } from "zod";

export const leadSchema = z.object({
  restaurant_name: z.string().min(2, "Restaurant name is required"),
  owner_name: z.string().min(2, "Your name is required"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[\d\s\-\(\)\+]+$/, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  city_state: z.string().min(2, "City and state are required"),
  revenue_range: z.string().min(1, "Please select a range"),
  source: z.string().optional(),
  message: z.string().optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
