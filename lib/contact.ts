export type ContactFields = { senderEmail: string; message: string };
export type ContactResult = {
  status: "success" | "error";
  message: string;
  errors?: Partial<Record<keyof ContactFields, string>>;
};
export type ContactInput = {
  senderEmail: unknown;
  message: unknown;
  website?: unknown;
};
export type ValidatedContact =
  | { ok: true; fields: ContactFields }
  | { ok: false; result: ContactResult };

export function validateContact(input: ContactInput): ValidatedContact {
  const errors: NonNullable<ContactResult["errors"]> = {};
  const senderEmail =
    typeof input.senderEmail === "string" ? input.senderEmail.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  const [local = "", domain = "", ...extra] = senderEmail.split("@");
  const validDomain =
    domain.split(".").length >= 2 &&
    domain
      .split(".")
      .every((label) => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(label));
  const validLocal =
    /^[a-z\d!#$%&'*+/=?^_`{|}~.-]+$/i.test(local) &&
    !local.startsWith(".") &&
    !local.endsWith(".") &&
    !local.includes("..");
  if (
    !senderEmail ||
    senderEmail.length > 254 ||
    local.length > 64 ||
    extra.length ||
    !validLocal ||
    !validDomain
  ) {
    errors.senderEmail = "Enter a valid email address (up to 254 characters).";
  }
  if (message.length < 10 || message.length > 5000)
    errors.message = "Write a message between 10 and 5,000 characters.";
  if (Object.keys(errors).length)
    return {
      ok: false,
      result: {
        status: "error",
        message: "Please check the highlighted fields.",
        errors,
      },
    };
  if (input.website)
    return {
      ok: false,
      result: {
        status: "error",
        message: "Your message could not be sent. Please contact me by email.",
      },
    };
  return { ok: true, fields: { senderEmail, message } };
}

// Best-effort per-process limits. A bounded map avoids retaining unbounded sender data.
// For distributed protection, configure rate limiting at the hosting layer.
export function createContactLimiter(windowMs = 10 * 60 * 1000) {
  const entries = new Map<string, { count: number; expires: number }>();
  let total = { count: 0, expires: 0 };
  return (key: string, now = Date.now()) => {
    for (const [id, entry] of entries)
      if (entry.expires <= now) entries.delete(id);
    if (total.expires <= now) total = { count: 0, expires: now + windowMs };
    const entry = entries.get(key) ?? { count: 0, expires: now + windowMs };
    if (total.count >= 30 || entry.count >= 3) return false;
    entries.set(key, { count: entry.count + 1, expires: entry.expires });
    total.count++;
    return true;
  };
}

export async function deliverContact(
  fields: ContactFields,
  config: { apiKey?: string; from?: string; to?: string },
  request: typeof fetch = fetch,
): Promise<ContactResult> {
  const unavailable: ContactResult = {
    status: "error",
    message:
      "The form is temporarily unavailable. Your message is still here; please email ahmetnishefcii@gmail.com directly.",
  };
  if (!config.apiKey?.trim() || !config.from?.trim() || !config.to?.trim())
    return unavailable;
  try {
    const response = await request("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: fields.senderEmail,
        subject: "Portfolio enquiry",
        text: `From: ${fields.senderEmail}\n\n${fields.message}`,
      }),
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok) return unavailable;
    const data: unknown = await response.json();
    if (
      !data ||
      typeof data !== "object" ||
      !("id" in data) ||
      typeof data.id !== "string" ||
      !data.id
    )
      return unavailable;
    return {
      status: "success",
      message:
        "Message sent. Thank you for getting in touch — I’ll reply by email.",
    };
  } catch {
    return unavailable;
  }
}
