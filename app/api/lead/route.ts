import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Log the lead for now
    console.log("New Lead Received:", body);

    // Placeholder for future integrations:
    // - Telegram Bot API
    // - Email (Resend/SendGrid)
    // - CRM Webhook
    // - Google Sheets

    return NextResponse.json({ success: true, message: "Lead captured successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error processing lead:", error);
    return NextResponse.json({ success: false, message: "Failed to process lead" }, { status: 500 });
  }
}
