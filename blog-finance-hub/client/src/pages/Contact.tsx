import Header from "@/components/Header";
import Sankofa from "@/components/Sankofa";
import { Mail, Linkedin, Twitter, CheckCircle, AlertCircle, Loader2, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const sendMessage = trpc.contact.send.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setErrorMessage("");
      setFormData({ name: "", email: "", subject: "", message: "" });
    },
    onError: () => {
      setErrorMessage("Delivery couldn’t be confirmed. Your draft is still here.");
    },
  });

  const draft = `${formData.message}\r\n\r\n${formData.name}\r\n${formData.email}`;
  const emailLink = `mailto:dekena.wade@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(draft)}`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sendMessage.isPending) return;
    const { name, email, subject, message } = formData;
    if (!name.trim() || !subject.trim() || message.trim().length < 10) {
      setErrorMessage("Please include a name, subject and at least 10 characters in your message.");
      return;
    }
    sendMessage.mutate({ name: name.trim(), email, subject: subject.trim(), message: message.trim() });
  };

  return (
    <>
      <Header />
      <main className="contact-page">
        <div className="contact-sheet">
          <section className="contact-note">
            <Sankofa className="contact-mark" decorative />
            <p className="contact-kicker">Dekena Wade · Brooklyn, NY</p>
            <h1>Get in touch</h1>
            <p>Have a question about an article, a collaboration in mind or an invitation to speak? I’d love to hear from you.</p>
            <a className="contact-email" href="mailto:dekena.wade@gmail.com">
              <Mail size={18} /> dekena.wade@gmail.com
            </a>
            <div className="contact-social">
              <a href="https://www.linkedin.com/in/dekenawade" target="_blank" rel="noopener noreferrer">
                <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
              </a>
              <a href="https://twitter.com/dekenawade" target="_blank" rel="noopener noreferrer">
                <Twitter size={16} /> X / Twitter <ArrowUpRight size={14} />
              </a>
            </div>
          </section>

          <section className="contact-compose">
            {submitted ? (
              <div role="status">
                <CheckCircle size={36} />
                <h2>Message sent!</h2>
                <p>Thanks for reaching out. I’ll get back to you within 2–3 business days.</p>
                <button className="btn btn-primary mt-6" onClick={() => setSubmitted(false)}>Send another message</button>
              </div>
            ) : (
              <>
                <h2>Send me a message</h2>
                <p>I usually reply within 2–3 business days.</p>
                <form onSubmit={handleSubmit}>
                  <fieldset disabled={sendMessage.isPending}>
                    <label>Name
                      <input name="name" autoComplete="name" required maxLength={100}
                        value={formData.name} onChange={handleChange} />
                    </label>
                    <label>Email
                      <input name="email" type="email" autoComplete="email" required
                        value={formData.email} onChange={handleChange} />
                    </label>
                    <label>Subject
                      <input name="subject" required maxLength={200}
                        value={formData.subject} onChange={handleChange} />
                    </label>
                    <label>Message
                      <textarea name="message" rows={5} required minLength={10} maxLength={5000}
                        placeholder="Tell me a little more…" value={formData.message} onChange={handleChange} />
                    </label>
                  </fieldset>
                  {errorMessage && <p role="alert"><AlertCircle size={18} />{errorMessage}</p>}
                  {errorMessage && sendMessage.isError && (
                    <p>
                      <a className="underline" href={emailLink}>Open draft in your email app</a>
                      {" "}and press Send there, or copy your message to dekena.wade@gmail.com.
                    </p>
                  )}
                  <button type="submit" className="btn btn-primary" disabled={sendMessage.isPending}>
                    {sendMessage.isPending ? <><Loader2 className="animate-spin" size={18} /> Sending…</> : <>Send message <ArrowUpRight size={18} /></>}
                  </button>
                </form>
              </>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
