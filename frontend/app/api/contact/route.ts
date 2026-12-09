import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    // Basic validation
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email." },
        { status: 400 },
      );
    }

    if (name.length > 100 || email.length > 254 || message.length > 5000) {
      return NextResponse.json(
        { success: false, message: "Input exceeds the allowed length." },
        { status: 400 },
      );
    }

    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL!,
      replyTo: email,
      subject: `New Portfolio Inquiry | ${name}`,
      html: `<!DOCTYPE html>
            <html>
              <body style="margin: 0; padding: 30px; background-color: #f4f4f5; font-family: Arial, sans-serif;">

                <div style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 12px; overflow: hidden;">

                  <div style="background: #2563eb; padding: 25px; color: white;">
                    <h2 style="margin: 0;">New Portfolio Message</h2>
                    <p style="margin-bottom: 0;">Someone just contacted you through your portfolio.</p>
                  </div>

                  <div style="padding: 25px;">

                    <h3 style="margin-top: 0; color: #18181b;">Sender Details</h3>

                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>

                    <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 25px 0;" />

                    <h3 style="color: #18181b;">Message</h3>

                    <div style="background: #f4f4f5; padding: 18px; border-radius: 8px; color: #3f3f46; line-height: 1.6; white-space: pre-wrap;">
                      ${message}
                    </div>

                    <p style="margin-top: 25px; color: #71717a; font-size: 13px;">
                      You can reply directly to this email to respond to the sender.
                    </p>

                  </div>

                  <div style="background: #fafafa; padding: 18px; text-align: center; color: #a1a1aa; font-size: 12px;">
                    Portfolio Contact Notification
                  </div>

                </div>

              </body>
            </html>`,
      text: `New Portfolio Message
            
            Name: ${name}
            Email: ${email}

            Message:
            ${message}

            Reply directly to this email to contact the sender.`,
    });

    if (error) {
      console.error("Resend Error:", error);

      return NextResponse.json(
        { success: false, message: "Failed to send your message." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully!",
      data,
    });
  } catch (error) {
    console.error("Contact API Error:", error);

    return NextResponse.json(
      { success: false, message: "Something went wrong." },
      { status: 500 },
    );
  }
}
