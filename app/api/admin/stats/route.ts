import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();

    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [totalUsers, totalResumes, totalPayments, premiumUsers] = await Promise.all([
      prisma.user.count(),
      prisma.resume.count(),
      prisma.payment.count(),
      prisma.user.count({
        where: {
          isPremium: true,
        },
      }),
    ]);

    return NextResponse.json({
      totalUsers,
      totalResumes,
      totalPayments,
      premiumUsers,
    });
  } catch (error: any) {
    console.error("Error fetching stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
