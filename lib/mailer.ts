import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function notify(to: string, subject: string, html: string) {
  if (!resend) {
    console.warn("Resend API key is missing. Skip sending email.", {
      to,
      subject,
    });
    return;
  }

  await resend.emails.send({
    from: "noreply@yourdomain.com",
    to,
    subject,
    html,
  });
}
