import { z } from "zod";

import { isValidPhone } from "./form-rules";

const captcha = z.object({ a: z.number().int(), b: z.number().int(), answer: z.number().int() });
const lang = z.enum(["ru", "en", "ba"]);

export const bookingSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().max(30).refine(isValidPhone),
  service: z.string().trim().max(120),
  message: z.string().trim().max(1000),
  lang,
  consent: z.literal(true),
  consentText: z.string().trim().min(10).max(1000),
  website: z.string().max(200),
  captcha,
});

export const dataRequestSchema = z.object({
  requestType: z.enum(["delete", "withdraw"]),
  contact: z.string().trim().min(5).max(200),
  comment: z.string().trim().max(1000),
  lang,
  consent: z.literal(true),
  website: z.string().max(200),
  captcha,
});

export type BookingInput = z.infer<typeof bookingSchema>;
export type DataRequestInput = z.infer<typeof dataRequestSchema>;
export type SubmitResult = { ok: true } | { ok: false; error: "captcha" | "server" };
