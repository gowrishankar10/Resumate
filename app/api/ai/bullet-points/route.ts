import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { suggestBulletPoints } from "@/lib/openai";

export async function POST(req: NextRequest) {
  // AI features temporarily disabled
  return NextResponse.json({ 
    error: "AI features are temporarily unavailable",
    message: "AI features are currently disabled. Please write your bullet points manually."
  }, { status: 503 });
  
  /* Original AI code - disabled
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { role, company, description } = await req.json();

    if (!role || !company || !description) {
      return NextResponse.json({ error: "Role, company, and description required" }, { status: 400 });
    }

    const bulletPoints = await suggestBulletPoints(role, company, description);

    return NextResponse.json({ bulletPoints });
  } catch (error: any) {
    console.error("Error generating bullet points:", error);
    return NextResponse.json({ error: "Failed to generate bullet points" }, { status: 500 });
  }
  */
}

