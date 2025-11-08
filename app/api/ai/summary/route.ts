import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { generateSummary } from "@/lib/openai";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  // AI features temporarily disabled
  return NextResponse.json({ 
    error: "AI features are temporarily unavailable",
    message: "AI features are currently disabled. Please write your summary manually."
  }, { status: 503 });
  
  /* Original AI code - disabled
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { experience, skills } = await req.json();

    if (!experience || !skills) {
      return NextResponse.json({ error: "Experience and skills required" }, { status: 400 });
    }

    const summary = await generateSummary(experience, skills);

    return NextResponse.json({ summary });
  } catch (error: any) {
    console.error("Error generating summary:", error);
    return NextResponse.json({ error: "Failed to generate summary" }, { status: 500 });
  }
  */
}

