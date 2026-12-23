import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const receiver = process.env.MAIL_RECEIVER_ADDRESS;

  if (!apiKey || !receiver) {
    console.error("[Email] Missing required environment variables", {
      hasResendApiKey: Boolean(apiKey),
      hasMailReceiver: Boolean(receiver),
    });
    return NextResponse.json(
      {
        error: "Email service is not configured. Please email me directly.",
      },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (name.length < 2 || name.length > 50) {
      return NextResponse.json(
        { error: "Please enter a name between 2 and 50 characters." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length < 5 || subject.length > 100) {
      return NextResponse.json(
        { error: "Subject must be between 5 and 100 characters." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 1000) {
      return NextResponse.json(
        { error: "Message must be between 10 and 1000 characters." },
        { status: 400 }
      );
    }

    const attachments: Array<{ filename: string; content: Buffer }> = [];
    for (let i = 0; i < 5; i++) {
      const entry = formData.get(`attachment_${i}`);
      if (!(entry instanceof File) || entry.size === 0) continue;
      if (entry.size > 10 * 1024 * 1024) {
        return NextResponse.json(
          { error: `Attachment "${entry.name}" exceeds the 10MB limit.` },
          { status: 400 }
        );
      }
      const buffer = await entry.arrayBuffer();
      attachments.push({
        filename: entry.name,
        content: Buffer.from(buffer),
      });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

    const currentDate = new Date().toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
      timeZoneName: "short",
    });

    const adminEmailHTML = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Portfolio Inquiry</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #1f2421; background-color: #f4f5f2; padding: 24px; margin: 0;">
        <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #dfe3dc; border-radius: 8px; padding: 32px;">
          <h1 style="font-size: 20px; font-weight: 600; margin: 0 0 6px 0; color: #111311;">New Portfolio Message</h1>
          <p style="font-size: 13px; color: #5c6359; margin: 0 0 24px 0;">Submitted via danyportofolio.vercel.app</p>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #5c6359; width: 90px;">From</td>
              <td style="padding: 8px 0; color: #111311; font-weight: 500;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #5c6359;">Reply-To</td>
              <td style="padding: 8px 0; color: #111311;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #5c6359;">Subject</td>
              <td style="padding: 8px 0; color: #111311; font-weight: 500;">${safeSubject}</td>
            </tr>
          </table>

          <div style="padding: 16px; background: #f8f9f7; border: 1px solid #e4e8e1; border-radius: 6px; font-size: 14px; line-height: 1.65; color: #1f2421;">
            ${safeMessage}
          </div>

          ${
            attachments.length > 0
              ? `<div style="margin-top: 16px; font-size: 13px; color: #5c6359;">
                  <strong>Attachments (${attachments.length}):</strong>
                  <ul style="margin: 6px 0 0 18px; padding: 0;">
                    ${attachments
                      .map(
                        (att) =>
                          `<li>${escapeHtml(att.filename)} (${(
                            att.content.length / 1024
                          ).toFixed(1)} KB)</li>`
                      )
                      .join("")}
                  </ul>
                </div>`
              : ""
          }

          <p style="margin: 24px 0 0 0; font-size: 12px; color: #757c72;">${currentDate}</p>
        </div>
      </body>
      </html>
    `;

    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: receiver,
      replyTo: email,
      subject: `Portfolio Inquiry: ${subject} (from ${name})`,
      html: adminEmailHTML,
      attachments: attachments.length > 0 ? attachments : undefined,
    });

    if (result.error) {
      console.error("[Contact] Resend error:", result.error);
      return NextResponse.json(
        { error: result.error.message || "Failed to deliver email." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      message: "Message sent successfully",
      id: result.data?.id,
      recipientName: name,
    });
  } catch (error) {
    console.error("[Contact] Unexpected error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to send message. Please try again.",
      },
      { status: 500 }
    );
  }
}
