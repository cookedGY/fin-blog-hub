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
function submit(data = input) {
  return createTRPCClient<AppRouter>({
    links: [httpBatchLink({ url, transformer: superjson })],
  }).contact.send.mutate(data);
}

it("accepts the site's batched request and routes replies to the visitor", async () => {
  send.mockResolvedValueOnce({ data: { id: "test-receipt" }, error: null });
  expect(await submit()).toEqual({ success: true });
  expect(send).toHaveBeenCalledWith(expect.objectContaining({
    to: ["dekena.wade@gmail.com"], replyTo: input.email, text: expect.stringContaining(input.message),
  }));
});

it("rejects invalid input before contacting the provider", async () => {
  send.mockClear();
  await expect(submit({ ...input, message: "short" })).rejects.toThrow();
  await expect(submit({ ...input, subject: "First\nSecond" })).rejects.toThrow();
  expect(send).not.toHaveBeenCalled();
});

it("triggers draft recovery on rejection or missing receipt", async () => {
  send.mockResolvedValueOnce({ error: { message: "private provider details" } });
  await expect(submit()).rejects.toThrow("Message delivery could not be confirmed.");
  send.mockResolvedValueOnce({ data: null, error: null });
  await expect(submit()).rejects.toThrow("Message delivery could not be confirmed.");
});

it("limits repeated requests and rejects GET requests", async () => {
  const post = (headers: Record<string, string>) =>
    fetch(url + "/contact.send", { method: "POST", headers, body: "{}" });
  expect((await post({ "x-forwarded-for": "192.0.2.1" })).status).not.toBe(429);
  for (let i = 0; i < 5; i++) await post({ "x-forwarded-for": "192.0.2.1" });
  expect((await post({ "x-forwarded-for": "192.0.2.1" })).status).toBe(429);
  expect((await fetch(url)).status).toBe(405);
});
