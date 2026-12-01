import { NextResponse } from "next/server";
import { Resend } from "resend";
import { addSubscriberToDatabase, isDatabaseConfigured } from "@/lib/db";

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const rawEmail = body.email;

    if (!rawEmail || typeof rawEmail !== "string") {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const email = rawEmail.trim().toLowerCase();

    // 1. Strict Server-Side Email Validation
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address (e.g. name@domain.com)." },
        { status: 400 }
      );
    }

    // Domain extension validity check
    const parts = email.split(".");
    const tld = parts[parts.length - 1];
    if (!tld || tld.length < 2 || !/^[a-z]+$/.test(tld)) {
      return NextResponse.json(
        { success: false, error: "Please provide an email with a valid domain extension." },
        { status: 400 }
      );
    }

    // 2. Require Persistent Database Configuration (Fail closed, never silently skip)
    if (!isDatabaseConfigured()) {
      console.error("[Newsletter API] Database connection is not configured (DATABASE_URL missing or invalid).");
      return NextResponse.json(
        {
          success: false,
          error: "Subscription service is temporarily unavailable. Please try again shortly.",
        },
        { status: 503 }
      );
    }

    // 3. Primary Persistent Storage & Duplicate Enforcement: Supabase PostgreSQL
    const dbResult = await addSubscriberToDatabase(email, "website_footer");

    if (dbResult.isDuplicate) {
      return NextResponse.json(
        {
          success: false,
          isDuplicate: true,
          error: "This email is already registered for L'Atelier Privé invitations.",
        },
        { status: 409 }
      );
    }

    if (!dbResult.success || !dbResult.subscriber) {
      console.error("[Newsletter API] Failed to persist subscriber to database:", dbResult.error);
      return NextResponse.json(
        {
          success: false,
          error: "Unable to save your subscription right now. Please try again shortly.",
        },
        { status: 500 }
      );
    }

    const databaseRecordId = dbResult.subscriber.id;

    // 4. Secondary Provider Layer & Admin Email Notification: Resend
    const apiKey = process.env.RESEND_API_KEY;
    const audienceId = process.env.RESEND_AUDIENCE_ID;
    const notificationRecipient = process.env.NOTIFICATION_EMAIL?.trim();
    const fromSender = process.env.RESEND_FROM_EMAIL || "VÉLORA Atelier <onboarding@resend.dev>";

    let notificationSent = false;

    if (apiKey && apiKey.trim() !== "") {
      const resend = new Resend(apiKey);

      // 4a. Optional Resend Audience Sync (never overrides committed Supabase record with 409)
      if (audienceId && audienceId.trim() !== "") {
        try {
          const { error } = await resend.contacts.create({
            email,
            audienceId,
            unsubscribed: false,
          });

          if (error) {
            const errorMsg = (error.message || "").toLowerCase();
            if (
              errorMsg.includes("already exists") ||
              errorMsg.includes("duplicate") ||
              (error as { statusCode?: number }).statusCode === 409 ||
              (error as { name?: string }).name === "conflict"
            ) {
              console.warn("[Newsletter API] Subscriber persisted in Supabase; contact already existed in Resend Audience.");
            } else {
              console.warn("[Newsletter API] Resend contact create notice:", error.message || error);
            }
          }
        } catch (contactErr) {
          console.warn("[Newsletter API] Resend contacts exception:", contactErr);
        }
      }

      // 4b. Dispatch Luxury Administrative Notification when NOTIFICATION_EMAIL is configured
      if (notificationRecipient) {
        try {
          const timestampFormatted = new Date().toUTCString();
          const safeEmail = escapeHtml(email);
          const safeTimestamp = escapeHtml(timestampFormatted);
          const safeRecordId = escapeHtml(databaseRecordId);
          const safeRecipient = escapeHtml(notificationRecipient);

          const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Atelier Subscriber</title>
</head>
<body style="margin: 0; padding: 0; background-color: #050811; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #FAF9F6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #050811; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width: 600px; width: 100%; background-color: #0C1220; border: 1px solid #1A2640; border-radius: 4px; overflow: hidden;">
          
          <!-- Brand Header -->
          <tr>
            <td style="padding: 36px 40px; border-bottom: 1px solid #1A2640; text-align: center; background-color: #080D1A;">
              <div style="font-family: Georgia, serif; font-size: 26px; letter-spacing: 0.28em; color: #FAF9F6; text-transform: uppercase;">VÉLORA</div>
              <div style="font-size: 10px; letter-spacing: 0.35em; color: #C2A878; text-transform: uppercase; margin-top: 6px;">Atelier · Copenhagen &amp; Milan</div>
            </td>
          </tr>

          <!-- Notification Notice -->
          <tr>
            <td style="padding: 36px 40px;">
              <div style="font-size: 11px; letter-spacing: 0.25em; text-transform: uppercase; color: #C2A878; font-weight: 600; margin-bottom: 12px;">New Patron Registration</div>
              <h1 style="font-family: Georgia, serif; font-size: 22px; font-weight: normal; color: #FAF9F6; margin: 0 0 16px 0; line-height: 1.4;">
                New subscriber confirmed for L'Atelier Privé.
              </h1>
              <p style="font-size: 13px; line-height: 1.6; color: #A0A8BA; margin: 0 0 28px 0;">
                A new patron has submitted their credentials to receive architectural lookbooks, salon invitations, and private access to limited edition stone and wood monoliths.
              </p>

              <!-- Subscriber Details Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #070B14; border: 1px solid #141D32; border-radius: 2px; margin-bottom: 28px;">
                <tr>
                  <td style="padding: 18px 22px; border-bottom: 1px solid #141D32;">
                    <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em; color: #8C96A8; margin-bottom: 4px;">Subscriber Email</div>
                    <div style="font-size: 15px; color: #C2A878; font-weight: 500; font-family: monospace;">${safeEmail}</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 18px 22px; border-bottom: 1px solid #141D32;">
                    <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em; color: #8C96A8; margin-bottom: 4px;">Registration Timestamp</div>
                    <div style="font-size: 13px; color: #E2E6ED;">${safeTimestamp}</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 18px 22px; border-bottom: 1px solid #141D32;">
                    <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em; color: #8C96A8; margin-bottom: 4px;">Acquisition Source</div>
                    <div style="font-size: 13px; color: #E2E6ED;">Website Global Footer · L'Atelier Privé</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 18px 22px;">
                    <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em; color: #8C96A8; margin-bottom: 4px;">Database Persistence</div>
                    <div style="font-size: 13px; color: #4ADE80;">
                      ✓ Recorded in Supabase PostgreSQL (ID: ${safeRecordId})
                    </div>
                  </td>
                </tr>
              </table>

              <div style="text-align: center; margin-top: 10px;">
                <a href="https://resend.com/emails" target="_blank" style="display: inline-block; background-color: #C2A878; color: #050811; text-decoration: none; font-size: 11px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; padding: 14px 28px; border-radius: 2px;">
                  Open Resend Dashboard →
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer Note -->
          <tr>
            <td style="padding: 24px 40px; background-color: #060A13; border-top: 1px solid #141D32; text-align: center;">
              <div style="font-size: 11px; color: #64748B; line-height: 1.5;">
                This is an automated administrative notification dispatched by the VÉLORA Living e-commerce engine.<br>
                Recipient: <span style="color: #A0A8BA;">${safeRecipient}</span>
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
          `;

          const { data: emailData, error: emailError } = await resend.emails.send({
            from: fromSender,
            to: [notificationRecipient],
            subject: `[VÉLORA Atelier] New Subscriber: ${email}`,
            html: emailHtml,
            text: `[VÉLORA Atelier] New Subscriber: ${email}\nTimestamp: ${timestampFormatted}\nSource: Website Footer · L'Atelier Privé\nRecipient: ${notificationRecipient}`,
          });

          if (emailError) {
            console.warn("[Newsletter API] Resend email notification error:", emailError.message || emailError);
          } else {
            notificationSent = Boolean(emailData?.id);
            console.log(`[Newsletter API] Automatic notification dispatched to ${notificationRecipient} (Email ID: ${emailData?.id})`);
          }
        } catch (emailErr) {
          console.warn("[Newsletter API] Notification email dispatch warning:", emailErr);
        }
      } else {
        console.warn("[Newsletter API] NOTIFICATION_EMAIL is not configured; skipped admin notification.");
      }
    } else {
      console.warn("[Newsletter API] RESEND_API_KEY is not configured; skipped admin notification.");
    }

    // 5. Return confirmed success response after Supabase persistence is confirmed
    return NextResponse.json(
      {
        success: true,
        message: "Bienvenue. Your private invitation is confirmed and on its way.",
        notificationSent,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Newsletter API] Unhandled exception:", error);
    return NextResponse.json(
      { success: false, error: "A momentary connection anomaly occurred. Please try again." },
      { status: 500 }
    );
  }
}
