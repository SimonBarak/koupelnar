// ROUTE contact form api
import { NextResponse } from "next/server";
import validator from "validator";
import Mailgun from "mailgun.js";

export async function POST(request: Request): Promise<Response> {
  try {
    // get form data from request
    const { email, message } = await request.json();

    // Validate email
    if (!validator.isEmail(email)) {
      return NextResponse.json(
        { error: "Invalid email format. Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Validate message
    if (!message || message.trim().length === 0) {
      return NextResponse.json(
        { error: "Message cannot be empty." },
        { status: 400 }
      );
    }

    // Check for required environment variables
    if (!process.env.MAILGUN_API_KEY || !process.env.MAILGUN_DOMAIN) {
      console.error("Missing required Mailgun configuration");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    const mailgun = new Mailgun(FormData);

    const mg = mailgun.client({
      username: "api",
      key: process.env.MAILGUN_API_KEY || "key-yourkeyhere",
    });

    // send email message
    try {
      await mg.messages.create(process.env.MAILGUN_DOMAIN, {
        from: email,
        to: "hi@simon-barak.link",
        subject: "New Contact Form Submission",
        text: "Hi bro",
      });

      return NextResponse.json(
        { message: "Email sent successfully" },
        { status: 200 }
      );
    } catch (error) {
      console.error("Mailgun error:", error);
      return NextResponse.json(
        { error: "Invalid request format" },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json(
      { error: "Invalid request format" },
      { status: 400 }
    );
  }
}
