import { describe, expect, it } from "vitest";

import { isValidPhone, makeCaptcha, verifyCaptcha } from "@/lib/form-rules";
import { bookingSchema } from "@/lib/requests.schema";

describe("captcha", () => {
  it("accepts only the correct sum", () => {
    expect(verifyCaptcha({ a: 3, b: 5, answer: 8 })).toBe(true);
    expect(verifyCaptcha({ a: 3, b: 5, answer: 9 })).toBe(false);
  });

  it("rejects numbers outside 1-9", () => {
    expect(verifyCaptcha({ a: 0, b: 0, answer: 0 })).toBe(false);
    expect(verifyCaptcha({ a: 50, b: 1, answer: 51 })).toBe(false);
  });

  it("builds a challenge from 1-9", () => {
    expect(makeCaptcha(() => 0)).toEqual({ a: 1, b: 1 });
    expect(makeCaptcha(() => 0.999)).toEqual({ a: 9, b: 9 });
  });
});

describe("phone", () => {
  it("accepts the agency's own format", () => {
    expect(isValidPhone("8 (927) 238-16-77")).toBe(true);
    expect(isValidPhone("+79272381677")).toBe(true);
  });

  it("rejects short numbers and letters", () => {
    expect(isValidPhone("12345")).toBe(false);
    expect(isValidPhone("позвоните мне")).toBe(false);
  });
});

describe("booking form", () => {
  const valid = {
    name: "Айгуль",
    phone: "8 (927) 238-16-77",
    service: "",
    message: "",
    lang: "ru",
    consent: true,
    consentText: "Я даю согласие на обработку данных для записи на консультацию.",
    website: "",
    captcha: { a: 2, b: 2, answer: 4 },
  };

  it("is refused without the consent tick", () => {
    expect(bookingSchema.safeParse(valid).success).toBe(true);
    expect(bookingSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
  });
});
