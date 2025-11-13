// app/api/chat/send-message/route.ts
import { NextRequest, NextResponse } from "next/server";

const N8N_WEBHOOK_URL =
  "https://n8n.digitalsignageindia.co.in/webhook/45370f92-22f9-4313-b8cc-cbdef8fd2212";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message } = body;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    console.log("Proxying message to n8n:", message);

    // Call n8n webhook from backend (no CORS issues)
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: message,
        userId: body.userId || "user123",
        timestamp: new Date().toISOString(),
      }),
    });

    const data = await response.json();

    console.log("n8n response:", data);

    if (!response.ok) {
      console.error("n8n error:", data);
      return NextResponse.json(
        { error: "Failed to get response from n8n", details: data },
        { status: response.status }
      );
    }

    // Return the n8n response to frontend
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Error in send-message API:", error);
    return NextResponse.json(
      { error: "Internal server error", details: String(error) },
      { status: 500 }
    );
  }
}