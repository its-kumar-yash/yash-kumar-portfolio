import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { EmailTemplate } from "@/components/email-template";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(1, "Message is required"),
});

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured. Add RESEND_API_KEY to .env.local and restart the dev server.",
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your name, email and message." },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;

    // construct the client lazily so a missing key never crashes the module
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: "Yash Kumar <onboarding@resend.dev>",
      to: ["its.yash.kumar23@gmail.com"],
      subject: `New message from ${name}`,
      replyTo: email,
      react: await EmailTemplate({ name, email, message }),
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 502 });
    }

    return NextResponse.json(
      { message: "Email sent successfully", id: data?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in contact form submission:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
