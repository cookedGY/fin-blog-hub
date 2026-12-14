import { Resend } from "resend";
import { ENV } from "./_core/env.js";

export interface ContactEmailData {
  fromName: string;
  fromEmail: string;
  subject: string;
  message: string;
}

function getResendClient(): Resend {
  if (!ENV.resendApiKey) {
    throw new Error(
      "RESEND_API_KEY is not configured. Please add it in the project secrets."
    );
  }
  return new Resend(ENV.resendApiKey);
}

export async function sendContactEmail(data: ContactEmailData): Promise<string> {
  const resend = getResendClient();

  const { data: receipt, error } = await resend.emails.send({
    from: "DeCodes Life <onboarding@resend.dev>",
    to: ["dekena.wade@gmail.com"],
    replyTo: data.fromEmail,
    subject: `[DeCodes Life] ${data.subject}`,
    text: `New message from DeCodes Life\n\nFrom: ${data.fromName}\nEmail: ${data.fromEmail}\nSubject: ${data.subject}\n\nMessage:\n${data.message}\n\n---\nReply to this email to respond directly to ${data.fromName}.`,
  });

  if (error || !receipt?.id) {
    throw new Error("Resend did not confirm message acceptance.");
  }
  return receipt.id;
}

// Only trusted copy goes into the visitor email. Never echo free-form input.
export async function sendContactConfirmation(email: string, receiptId: string) {
  const options = {
    idempotencyKey: `contact-confirmation/${receiptId}`,
    signal: AbortSignal.timeout(4000),
  };
  const { data, error } = await getResendClient().emails.send({
    from: "Dekena Wade | DeCodes Life <hello@decodes.space>",
    to: [email],
    replyTo: "dekena.wade@gmail.com",
    subject: "Thanks for reaching out to DeCodes Life",
    text: [
      "Hi there,",
      "Thanks for writing to me through DeCodes Life. Your message came through. I usually reply within 2–3 business days.",
      "If you’d like to add anything, just reply to this email.",
      "Dekena Wade\nDeCodes Life",
      "This is an automatic confirmation. If you didn’t send a message, you can ignore this email.",
    ].join("\n\n"),
    headers: { "Auto-Submitted": "auto-replied" },
  }, options);
  if (error || !data?.id) throw new Error("Confirmation was not accepted.");
}
