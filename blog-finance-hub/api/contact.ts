import type { IncomingMessage, ServerResponse } from "node:http";
import { initTRPC } from "@trpc/server";
import { nodeHTTPRequestHandler } from "@trpc/server/adapters/node-http";
import superjson from "superjson";
import { contactInput, deliverContact } from "../server/contact.js";

// Expose only the form mutation on Vercel, using the site's existing tRPC client.
const t = initTRPC.create({ transformer: superjson });
const router = t.router({
  contact: t.router({
    send: t.procedure.input(contactInput).mutation(({ input }) => deliverContact(input)),
  }),
});

// Best-effort per-instance throttle. Vercel overwrites x-forwarded-for.
const attempts = new Map<string, number>();
let resetAt = 0;

export default async function contact(req: IncomingMessage, res: ServerResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.writeHead(405).end();
    return;
  }
  if (req.headers["sec-fetch-site"] === "cross-site") {
    res.writeHead(403).end();
    return;
  }
  const limit = 64 * 1024;
  if (Number(req.headers["content-length"]) > limit) {
    res.writeHead(413).end();
    return;
  }
  const now = Date.now();
  if (now >= resetAt) {
    attempts.clear();
    resetAt = now + 60_000;
  }
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress);
  const count = attempts.get(ip) ?? 0;
  if (count >= 5 || attempts.size >= 5000) {
    res.setHeader("Retry-After", Math.ceil((resetAt - now) / 1000));
    res.writeHead(429).end();
    return;
  }
  attempts.set(ip, count + 1);
  await nodeHTTPRequestHandler({
    req, res, router, path: "contact.send", maxBodySize: limit,
  });
}
