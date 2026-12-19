import { createServerFn } from "@tanstack/react-start";

import { verifyCaptcha } from "./form-rules";
import { bookingSchema, dataRequestSchema, type SubmitResult } from "./requests.schema";

// Public forms: no sign-in. Rows are written with the server-side client; visitors can never read them.
export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => bookingSchema.parse(input))
  .handler(async ({ data }): Promise<SubmitResult> => {
    // Honeypot field: bots fill it, people never see it.
    if (data.website !== "") return { ok: true };
    if (!verifyCaptcha(data.captcha)) return { ok: false, error: "captcha" };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("booking_requests").insert({
      name: data.name,
      phone: data.phone,
      service: data.service,
      message: data.message,
      lang: data.lang,
      consent_text: data.consentText,
    });
    if (error) {
      console.error("booking_requests insert failed:", error.message);
      return { ok: false, error: "server" };
    }
    return { ok: true };
  });

export const submitDataRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => dataRequestSchema.parse(input))
  .handler(async ({ data }): Promise<SubmitResult> => {
    if (data.website !== "") return { ok: true };
    if (!verifyCaptcha(data.captcha)) return { ok: false, error: "captcha" };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("data_requests").insert({
      request_type: data.requestType,
      contact: data.contact,
      comment: data.comment,
      lang: data.lang,
    });
    if (error) {
      console.error("data_requests insert failed:", error.message);
      return { ok: false, error: "server" };
    }
    return { ok: true };
  });
