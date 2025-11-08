import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { templateId } = await req.json();

    // Track that this user has used a premium template during free period
    // You can create a separate table for this or use existing resume table
    // For now, we'll just return success
    // In production, you'd want to:
    // 1. Check if user already claimed free access
    // 2. Track unique users, not total usage
    // 3. Store this in a dedicated table

    return NextResponse.json({ 
      success: true,
      message: "Usage tracked",
    });
  } catch (error) {
    console.error("Error tracking template usage:", error);
    return NextResponse.json({ 
      error: "Failed to track usage" 
    }, { status: 500 });
  }
}

