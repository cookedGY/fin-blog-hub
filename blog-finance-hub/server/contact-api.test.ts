import { createServer } from "node:http";
import { afterAll, beforeAll, expect, it, vi } from "vitest";
import { createTRPCClient, httpBatchLink } from "@trpc/client";
import superjson from "superjson";
import type { AppRouter } from "./routers";
import handler from "../api/contact";

const send = vi.hoisted(() => vi.fn());
vi.mock("./_core/env", () => ({ ENV: { resendApiKey: "test-only" } }));
vi.mock("resend", () => ({ Resend: class { emails = { send }; } }));

const server = createServer(handler);
let url: string;
beforeAll(async () => {
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Missing port");
  url = `http://127.0.0.1:${address.port}/api/trpc`;
});
afterAll(() => server.close());

const input = { name: "Reader", email: "reader@example.org", subject: "Question", message: "Message from the site" };
function submit(data = input, ip = "192.0.2.7") {
  return createTRPCClient<AppRouter>({
    links: [httpBatchLink({ url, transformer: superjson, headers: { "x-forwarded-for": ip } })],
  }).contact.send.mutate(data);
}

it("accepts the site's batched request and routes replies to the visitor", async () => {
  send.mockResolvedValueOnce({ data: { id: "test-receipt" }, error: null });
  send.mockResolvedValueOnce({ data: { id: "confirmation" }, error: null });
  expect(await submit()).toEqual({ success: true });
  expect(send).toHaveBeenCalledWith(expect.objectContaining({
    to: ["dekena.wade@gmail.com"], replyTo: input.email, text: expect.stringContaining(input.message),
  }));
});

it("confirms receipt without forwarding visitor-provided content", async () => {
  send.mockClear();
  send.mockResolvedValueOnce({ data: { id: "accepted" } })
    .mockResolvedValueOnce({ data: { id: "confirmed" } });
  await submit();
  expect(send).toHaveBeenCalledTimes(2);
  const [email, options] = send.mock.calls[1];
  expect(email.to).toEqual([input.email]);
  expect(email.replyTo).toBe("dekena.wade@gmail.com");
  expect(email.text).toContain("2–3 business days");
  expect(email.text).not.toContain(input.message);
  expect(email.subject).not.toContain(input.subject);
  expect(options.idempotencyKey).toBe("contact-confirmation/accepted");
});

it("rejects invalid input before contacting the provider", async () => {
  send.mockClear();
  await expect(submit({ ...input, message: "short" })).rejects.toThrow();
  await expect(submit({ ...input, subject: "First\nSecond" })).rejects.toThrow();
  expect(send).not.toHaveBeenCalled();
});

it("triggers draft recovery on rejection or missing receipt", async () => {
  send.mockClear();
  send.mockResolvedValueOnce({ error: { message: "private provider details" } });
  await expect(submit(input, "192.0.2.8")).rejects.toThrow("Message delivery could not be confirmed.");
  send.mockResolvedValueOnce({ data: null, error: null });
  await expect(submit(input, "192.0.2.8")).rejects.toThrow("Message delivery could not be confirmed.");
  expect(send).toHaveBeenCalledTimes(2);
});

it("keeps success when only the visitor confirmation fails", async () => {
  send.mockClear();
  send.mockResolvedValueOnce({ data: { id: "accepted" } })
    .mockRejectedValueOnce(new Error("Timeout"));
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  try {
    expect(await submit(input, "192.0.2.5")).toEqual({ success: true });
    expect(warn).toHaveBeenCalledOnce();
    expect(send).toHaveBeenCalledTimes(2);
  } finally {
    warn.mockRestore();
  }
});

it("limits repeated requests and rejects GET requests", async () => {
  const post = (headers: Record<string, string>) =>
    fetch(url + "/contact.send", { method: "POST", headers, body: "{}" });
  expect((await post({ "x-forwarded-for": "192.0.2.1" })).status).not.toBe(429);
  for (let i = 0; i < 5; i++) await post({ "x-forwarded-for": "192.0.2.1" });
  expect((await post({ "x-forwarded-for": "192.0.2.1" })).status).toBe(429);
  expect((await fetch(url)).status).toBe(405);
});
