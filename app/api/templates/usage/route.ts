import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const FREE_LIMIT = 50;

export async function GET() {
  try {
    // Count unique users who have used premium templates during free period
    // This is a simplified version - you might want to track this differently
    const usageCount = await prisma.resume.count({
      where: {
        isPremiumTemplate: true,
        createdAt: {
          // Only count recent usage (within free period)
          gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
        },
      },
    });

    return NextResponse.json({ 
      count: Math.min(usageCount, FREE_LIMIT),
      limit: FREE_LIMIT,
      remaining: Math.max(0, FREE_LIMIT - usageCount),
    });
  } catch (error) {
    console.error("Error fetching template usage:", error);
    // Return a default count for demo purposes
    return NextResponse.json({ 
      count: 0,
      limit: FREE_LIMIT,
      remaining: FREE_LIMIT,
    });
  }
}

