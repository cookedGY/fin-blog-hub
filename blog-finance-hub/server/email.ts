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

export async function sendContactEmail(data: ContactEmailData): Promise<void> {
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
}
