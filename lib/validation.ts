import { z } from "zod";

const phone = z
  .string()
  .trim()
  .min(9, "Enter a phone number we can reach you on")
  .regex(/^[+\d][\d\s-]{8,}$/, "Use digits, spaces or + only");

export const askSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name"),
  contact: z.string().trim().min(5, "Add a phone number or email"),
  question: z.string().trim().min(10, "A little more detail helps us answer").max(600),
});
export type AskValues = z.infer<typeof askSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name"),
  email: z.email("Enter a valid email"),
  phone: phone.optional().or(z.literal("")),
  branch: z.string().min(1, "Choose a branch"),
  message: z.string().trim().min(10, "A little more detail helps us answer").max(1000),
});
export type ContactValues = z.infer<typeof contactSchema>;

export const bookingDetailsSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name"),
  phone,
  email: z.email("Enter a valid email").optional().or(z.literal("")),
  notes: z.string().max(400).optional(),
  firstVisit: z.boolean(),
  agree: z.boolean().refine((v) => v, "Please accept the booking policy"),
});
export type BookingDetailsValues = z.infer<typeof bookingDetailsSchema>;

export const bridalEnquirySchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name"),
  phone,
  email: z.email("Enter a valid email"),
  weddingDate: z.string().min(1, "Choose your wedding date"),
  style: z.string().min(1, "Choose a dressing style"),
  branch: z.string().min(1, "Choose a branch"),
  guests: z.number({ error: "Enter a number" }).int().min(0).max(30),
  message: z.string().max(800).optional(),
});
export type BridalEnquiryValues = z.infer<typeof bridalEnquirySchema>;
