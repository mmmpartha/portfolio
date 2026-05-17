import { Resend } from "resend";
import { NextResponse } from "next/server";

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email service is not configured. Add RESEND_API_KEY to .env.local" },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { name, email, subject, message, template } = body as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
      template?: string;
    };

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    const to = process.env.CONTACT_TO_EMAIL ?? "mpparthipan1998@gmail.com";
    const from =
      process.env.RESEND_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>";

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email.trim(),
      subject: `✨ New Inquiry — ${subject.trim()}`,
    
      html: `
      <div style="
        margin:0;
        padding:40px 16px;
        background:#f4f7fb;
        font-family:Inter,Arial,sans-serif;
      ">
    
        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="max-width:640px; margin:0 auto;"
        >
    
          <tr>
            <td>
    
              <!-- Main Card -->
              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  background:#ffffff;
                  border-radius:28px;
                  overflow:hidden;
                  border:1px solid #e5e7eb;
                  box-shadow:
                    0 10px 30px rgba(0,0,0,0.05);
                "
              >
    
                <!-- Header -->
                <tr>
                  <td
                    style="
                      padding:40px 40px 28px;
                      background:
                        linear-gradient(
                          135deg,
                          #6366f1 0%,
                          #8b5cf6 100%
                        );
                    "
                  >
    
                    <table width="100%">
                      <tr>
    
                        <td align="left">
    
                          <div style="
                            display:inline-block;
                            background:rgba(255,255,255,0.15);
                            color:#ffffff;
                            padding:10px 16px;
                            border-radius:999px;
                            font-size:12px;
                            font-weight:700;
                            letter-spacing:.5px;
                          ">
                            NEW PORTFOLIO MESSAGE
                          </div>
    
                        </td>
    
                        <td align="right">
    
                          <div style="
                            font-size:13px;
                            color:rgba(255,255,255,0.8);
                            font-weight:500;
                          ">
                            Portfolio Contact
                          </div>
    
                        </td>
    
                      </tr>
                    </table>
    
                    <h1 style="
                      margin:28px 0 12px;
                      font-size:34px;
                      line-height:1.2;
                      font-weight:800;
                      color:#ffffff;
                      letter-spacing:-1px;
                    ">
                      ${escapeHtml(subject.trim())}
                    </h1>
    
                    <p style="
                      margin:0;
                      font-size:15px;
                      line-height:1.8;
                      color:rgba(255,255,255,0.9);
                    ">
                      You received a new inquiry from your portfolio website.
                    </p>
    
                  </td>
                </tr>
    
                <!-- Body -->
                <tr>
                  <td style="padding:36px 40px;">
    
                    <!-- Info Table -->
                    <table
                      width="100%"
                      cellpadding="0"
                      cellspacing="0"
                      border="0"
                    >
    
                      <!-- Name -->
                      <tr>
                        <td style="padding-bottom:18px;">
    
                          <table
                            width="100%"
                            cellpadding="0"
                            cellspacing="0"
                            border="0"
                            style="
                              background:#f9fafb;
                              border:1px solid #eef2f7;
                              border-radius:18px;
                            "
                          >
    
                            <tr>
    
                              <td
                                width="120"
                                valign="top"
                                style="
                                  padding:18px 20px;
                                  font-size:12px;
                                  color:#9ca3af;
                                  text-transform:uppercase;
                                  letter-spacing:.7px;
                                  font-weight:700;
                                "
                              >
                                Client
                              </td>
    
                              <td
                                valign="top"
                                style="
                                  padding:18px 20px;
                                  font-size:16px;
                                  font-weight:600;
                                  color:#111827;
                                "
                              >
                                ${escapeHtml(name.trim())}
                              </td>
    
                            </tr>
    
                          </table>
    
                        </td>
                      </tr>
    
                      <!-- Email -->
                      <tr>
                        <td style="padding-bottom:18px;">
    
                          <table
                            width="100%"
                            cellpadding="0"
                            cellspacing="0"
                            border="0"
                            style="
                              background:#f9fafb;
                              border:1px solid #eef2f7;
                              border-radius:18px;
                            "
                          >
    
                            <tr>
    
                              <td
                                width="120"
                                valign="top"
                                style="
                                  padding:18px 20px;
                                  font-size:12px;
                                  color:#9ca3af;
                                  text-transform:uppercase;
                                  letter-spacing:.7px;
                                  font-weight:700;
                                "
                              >
                                Email
                              </td>
    
                              <td
                                valign="top"
                                style="
                                  padding:18px 20px;
                                "
                              >
    
                                <a
                                  href="mailto:${escapeHtml(email.trim())}"
                                  style="
                                    color:#4f46e5;
                                    text-decoration:none;
                                    font-size:15px;
                                    font-weight:600;
                                  "
                                >
                                  ${escapeHtml(email.trim())}
                                </a>
    
                              </td>
    
                            </tr>
    
                          </table>
    
                        </td>
                      </tr>
    
                      ${
                        template
                          ? `
                      <!-- Service -->
                      <tr>
                        <td style="padding-bottom:18px;">
    
                          <table
                            width="100%"
                            cellpadding="0"
                            cellspacing="0"
                            border="0"
                            style="
                              background:#f9fafb;
                              border:1px solid #eef2f7;
                              border-radius:18px;
                            "
                          >
    
                            <tr>
    
                              <td
                                width="120"
                                valign="top"
                                style="
                                  padding:18px 20px;
                                  font-size:12px;
                                  color:#9ca3af;
                                  text-transform:uppercase;
                                  letter-spacing:.7px;
                                  font-weight:700;
                                "
                              >
                                Service
                              </td>
    
                              <td
                                valign="top"
                                style="
                                  padding:18px 20px;
                                  font-size:15px;
                                  font-weight:600;
                                  color:#111827;
                                "
                              >
                                ${escapeHtml(template.trim())}
                              </td>
    
                            </tr>
    
                          </table>
    
                        </td>
                      </tr>
                      `
                          : ""
                      }
    
                    </table>
    
                    <!-- Message -->
                    <div style="margin-top:10px;">
    
                      <p style="
                        margin:0 0 12px;
                        font-size:12px;
                        color:#9ca3af;
                        text-transform:uppercase;
                        letter-spacing:.8px;
                        font-weight:700;
                      ">
                        Project Message
                      </p>
    
                      <div style="
                        background:#f9fafb;
                        border:1px solid #eef2f7;
                        border-radius:22px;
                        padding:28px;
                        font-size:15px;
                        line-height:1.9;
                        color:#374151;
                        white-space:pre-wrap;
                      ">
                        ${escapeHtml(message.trim())}
                      </div>
    
                    </div>
    
                  </td>
                </tr>
    
                <!-- Footer -->
                <tr>
                  <td
                    style="
                      padding:24px 40px;
                      border-top:1px solid #f1f5f9;
                      background:#fcfcfd;
                    "
                  >
    
                    <table width="100%">
                      <tr>
    
                        <td align="left">
    
                          <p style="
                            margin:0;
                            font-size:13px;
                            color:#9ca3af;
                          ">
                            Sent from portfolio contact form
                          </p>
    
                        </td>
    
                        <td align="right">
    
                          <p style="
                            margin:0;
                            font-size:13px;
                            color:#111827;
                            font-weight:700;
                          ">
                            🚀 Portfolio System
                          </p>
    
                        </td>
    
                      </tr>
                    </table>
    
                  </td>
                </tr>
    
              </table>
    
            </td>
          </tr>
    
        </table>
    
      </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
