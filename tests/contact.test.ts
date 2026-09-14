import { test } from "node:test";
import assert from "node:assert/strict";
import {
  validateContact,
  deliverContact,
  createContactLimiter,
} from "../lib/contact.ts";

const valid = {
  senderEmail: "ahmet+portfolio@example.com",
  message: "A production engineering opportunity.",
};
test("validates and trims real contact input", () => {
  assert.deepEqual(
    validateContact({
      senderEmail: ` ${valid.senderEmail} `,
      message: `  ${valid.message}  `,
    }),
    { ok: true, fields: valid },
  );
});
test("rejects invalid addresses and non-string input", () => {
  for (const email of [
    "a@b",
    "a..b@example.com",
    ".a@example.com",
    "a@example..com",
    "a@-example.com",
    "a@example.com\r\nBcc: test@example.com",
    "a@@example.com",
    "a".repeat(65) + "@example.com",
    null,
    new Blob(["hello"]),
  ]) {
    assert.equal(
      validateContact({ ...valid, senderEmail: email }).ok,
      false,
      String(email),
    );
  }
});
test("rejects empty, whitespace, short, oversized messages and honeypots", () => {
  for (const message of ["", " ".repeat(20), "short", "x".repeat(5001), null])
    assert.equal(validateContact({ ...valid, message }).ok, false);
  assert.equal(
    validateContact({ ...valid, website: "https://spam.example" }).ok,
    false,
  );
  assert.equal(
    validateContact({ ...valid, message: "x".repeat(5000) }).ok,
    true,
  );
});
test("missing configuration never makes a provider request", async () => {
  const request: typeof fetch = async () => {
    throw new Error("Must not be called");
  };
  assert.equal((await deliverContact(valid, {}, request)).status, "error");
});
test("provider errors, network failures and malformed successes fail safely", async () => {
  const config = {
    apiKey: "secret-test-key",
    from: "sender@example.com",
    to: "owner@example.com",
  };
  for (const request of [
    async () => new Response("provider details", { status: 429 }),
    async () => {
      throw new Error("secret-test-key");
    },
    async () => Response.json({ error: "bad" }),
  ]) {
    const result = await deliverContact(valid, config, request);
    assert.equal(result.status, "error");
    assert.equal(result.message.includes("secret-test-key"), false);
  }
});
test("sends plain text and only reports success with a provider message ID", async () => {
  const result = await deliverContact(
    valid,
    { apiKey: "test", from: "sender@example.com", to: "owner@example.com" },
    async (url, options) => {
      assert.equal(url, "https://api.resend.com/emails");
      const body = JSON.parse(options?.body as string);
      assert.equal(body.reply_to, valid.senderEmail);
      assert.ok(body.text.includes(valid.message));
      assert.equal(body.html, undefined);
      return Response.json({ id: "message-id" });
    },
  );
  assert.equal(result.status, "success");
});
test("limits repeated senders and expires the limit", () => {
  const allow = createContactLimiter(100);
  assert.equal(allow("sender", 0), true);
  assert.equal(allow("sender", 1), true);
  assert.equal(allow("sender", 2), true);
  assert.equal(allow("sender", 3), false);
  assert.equal(allow("sender", 101), true);
});
test("bounds global sends even when senders rotate", () => {
  const allow = createContactLimiter(100);
  for (let i = 0; i < 30; i++) assert.equal(allow(String(i), 0), true);
  assert.equal(allow("another", 1), false);
  assert.equal(allow("another", 101), true);
});
