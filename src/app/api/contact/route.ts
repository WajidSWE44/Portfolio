import nodemailer from "nodemailer";
const reply = (message: string, status = 200) => Response.json({ message }, { status });
// Honeypot only; add rate limiting (e.g. Vercel Firewall) if spam appears.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const s = (k: string) => (typeof b?.[k] === "string" ? b[k].trim() : "");
  const [name, email, subject, message] = ["name","email","subject","message"].map(s);
  if (s("website")) return reply("Message rejected.", 400);
  if (!name || !subject || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10 || message.length > 3000 || name.length > 120 || subject.length > 120)
    return reply("Please complete every field with a valid email and a message of at least 10 characters.", 400);
  const { GMAIL_USER: user, GMAIL_APP_PASSWORD: pass } = process.env;
  if (!user || !pass) return reply("The form is not configured yet, so nothing was sent. Please email me directly.", 503);
  try {
    await nodemailer.createTransport({ service: "gmail", auth: { user, pass } })
      .sendMail({ from: user, to: user, replyTo: email, subject: `Portfolio: ${subject}`, text: `${name} <${email}>\n\n${message}` });
    return reply("Message sent. Thank you.");
  } catch { return reply("Sending failed. Please email me directly.", 502); }
}
