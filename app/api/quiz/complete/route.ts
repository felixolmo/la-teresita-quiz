import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { answers } = await req.json();

  let path = "venue_full";
  if (answers?.venue === "Catering Only") path = "catering_only";
  if (answers?.catering === "Plated" && (answers?.budget === "$50–$100" || answers?.budget === "$100+")) path = "premium_plated";
  if (answers?.catering === "Cocktail") path = "cocktail_style";

  const summary: string[] = [
    `Event type: ${answers?.eventType || "N/A"}`,
    `Guests: ${answers?.guests || "N/A"}`,
    `Catering: ${answers?.catering || "N/A"}`,
    `Venue need: ${answers?.venue || "N/A"}`,
    `Bar service: ${answers?.barService || "N/A"}`,
    `Timing: ${answers?.date || "N/A"}`,
    `Budget/guest: ${answers?.budget || "N/A"}`
  ];

  return NextResponse.json({ path, summary });
}
