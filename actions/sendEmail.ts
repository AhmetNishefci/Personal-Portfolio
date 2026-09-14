"use server";

import { createHash } from "node:crypto";
import {
  createContactLimiter,
  deliverContact,
  validateContact,
  type ContactResult,
} from "@/lib/contact";

const allowContact = createContactLimiter();

export async function sendEmail(formData: FormData): Promise<ContactResult> {
  const validated = validateContact({
    senderEmail: formData.get("senderEmail"),
    message: formData.get("message"),
    website: formData.get("website"),
  });
  if (!validated.ok) return validated.result;
  const key = createHash("sha256")
    .update(validated.fields.senderEmail.toLowerCase())
    .digest("hex");
  if (!allowContact(key))
    return {
      status: "error",
      message:
        "Too many messages in a short time. Please try again in 10 minutes, or email me directly.",
    };
  return deliverContact(validated.fields, {
    apiKey: process.env.RESEND_API_KEY,
    from: process.env.CONTACT_FROM || "Ahmet Portfolio <onboarding@resend.dev>",
    to: process.env.CONTACT_TO || "ahmetnishefcii@gmail.com",
  });
}
