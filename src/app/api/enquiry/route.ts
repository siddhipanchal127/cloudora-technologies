
type Enquiry = {
  name: string;
  email: string;
  service: string;
  budget?: string;
  details: string;
};

const enquiryEmail = process.env.ENQUIRY_TO_EMAIL;
const resendKey = process.env.RESEND_API_KEY;
const resendFrom = process.env.RESEND_FROM_EMAIL;

async function sendEmail(data: Enquiry) {
  if (!resendKey || !resendFrom || !enquiryEmail) {
    throw new Error("Email integration is not configured");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: resendFrom,
      to: [enquiryEmail],
      reply_to: data.email,
      subject: `New Project Enquiry - ${data.name}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Service: ${data.service}`,
        `Budget: ${data.budget || "Not specified"}`,
        `Project Details: ${data.details}`,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    throw new Error("Email delivery failed");
  }

  return "sent";
}

async function sendTelegram(data: Enquiry) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    throw new Error("Telegram integration is not configured");
  }

  const message = [
    "🔔 New Cloudora Project Enquiry",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Service: ${data.service}`,
    `Budget: ${data.budget || "Not specified"}`,
    `Details: ${data.details}`,
  ].join("\n");

  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Telegram delivery failed");
  }

  return "sent";
}

async function saveToGoogleSheets(data: Enquiry) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (!url) {
    throw new Error("Google Sheets integration is not configured");
  }

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    redirect: "follow",
  });

  if (!response.ok) {
    throw new Error("Google Sheets save failed");
  }

  return "saved";
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (!body || typeof body !== "object") {
      return Response.json(
        { success: false, message: "Invalid enquiry data" },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const name = typeof data.name === "string" ? data.name.trim() : "";
    const email = typeof data.email === "string" ? data.email.trim() : "";
    const service = typeof data.service === "string" ? data.service.trim() : "";
    const budget = typeof data.budget === "string" ? data.budget.trim() : "";
    const details = typeof data.details === "string" ? data.details.trim() : "";

    if (
      !name || name.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 ||
      !service || service.length > 100 ||
      details.length < 5 || details.length > 5000 ||
      budget.length > 100
    ) {
      return Response.json(
        { success: false, message: "Please provide valid enquiry details." },
        { status: 400 }
      );
    }

    const enquiry: Enquiry = { name, email, service, budget, details };

    const integrations = [
      {
        channel: "email",
        configured: Boolean(resendKey && resendFrom && enquiryEmail),
        send: () => sendEmail(enquiry),
      },
      {
        channel: "telegram",
        configured: Boolean(
          process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID
        ),
        send: () => sendTelegram(enquiry),
      },
      {
        channel: "googleSheets",
        configured: Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL),
        send: () => saveToGoogleSheets(enquiry),
      },
    ];

    const active = integrations.filter((item) => item.configured);

    if (active.length === 0) {
      return Response.json(
        { success: false, message: "No enquiry services are configured yet." },
        { status: 503 }
      );
    }

    const results = await Promise.allSettled(
      active.map((item) => item.send())
    );

    const status = Object.fromEntries(
      active.map((item, index) => [
        item.channel,
        results[index].status === "fulfilled" ? "success" : "failed",
      ])
    );

    const successCount = results.filter(
      (result) => result.status === "fulfilled"
    ).length;

    return Response.json(
      {
        success: successCount > 0,
        message:
          successCount === active.length
            ? "Enquiry delivered successfully."
            : "Enquiry partially delivered. Some services need attention.",
        status,
      },
      { status: successCount > 0 ? 200 : 502 }
    );
  } catch {
    return Response.json(
      { success: false, message: "Unable to process enquiry." },
      { status: 500 }
    );
  }
}

