import { z } from "zod";

export const budgets = ["₹20,000–₹35,000", "₹35,000–₹50,000", "₹50,000–₹1,00,000", "₹1,00,000+", "Not sure yet"] as const;
export const serviceOptions = ["Social Media Marketing", "Performance Marketing", "Website Design & Development", "SEO & Local SEO", "Content & Video Production", "Branding & Creative Design"] as const;
export const industryOptions = ["Healthcare & Wellness", "Real Estate", "Hospitality", "Architecture & Interiors", "Manufacturing", "Professional Services", "Lifestyle / Retail", "Other"] as const;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(80),
  businessName: z.string().trim().min(2, "Please enter your business name.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{8,16}$/, "Enter a valid phone number, e.g. +91 98765 43210."),
  email: z.string().trim().email("Enter a complete email address."),
  industry: z.enum(industryOptions, { message: "Choose the industry closest to yours." }),
  services: z.array(z.enum(serviceOptions)).min(1, "Choose at least one service."),
  budget: z.enum(budgets, { message: "Choose a budget range." }),
  goals: z.string().trim().min(10, "Tell us a little about your goals (at least 10 characters).").max(2000),
  // Spam protection: honeypot must stay empty; form must be open for >3s.
  website: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number(),
});

export type ContactInput = z.infer<typeof contactSchema>;
