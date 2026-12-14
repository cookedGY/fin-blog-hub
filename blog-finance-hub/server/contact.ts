import { z } from "zod";
import { sendContactEmail } from "./email.js";

const singleLine = z.string().trim().min(1).regex(/^[^\r\n]+$/);
export const contactInput = z.object({
  name: singleLine.max(100),
  email: z.string().trim().email().max(254),
  subject: singleLine.max(200),
  message: z.string().trim().min(10).max(5000),
});

export async function deliverContact({ name, email, subject, message }: z.infer<typeof contactInput>) {
  try {
    await sendContactEmail({ fromName: name, fromEmail: email, subject, message });
  } catch {
    throw new Error("Message delivery could not be confirmed.");
  }
  return { success: true };
}
