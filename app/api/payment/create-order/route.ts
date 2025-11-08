import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createRazorpayOrder } from "@/lib/razorpay";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  // Payment features disabled
  return NextResponse.json({ 
    error: "Payment features are temporarily unavailable",
    message: "Payment features are currently disabled. All features are available for free."
  }, { status: 503 });
  
  /* Original payment code - disabled
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { plan } = await req.json(); // "one-time" or "monthly"
    const amount = plan === "one-time" ? 19900 : 9900; // in paise

    const order = await createRazorpayOrder({
      amount,
      currency: "INR",
      receipt: `resumate_${user.id}_${Date.now()}`,
      notes: {
        userId: user.id,
        plan,
      },
    });

    // Create payment record
    await prisma.payment.create({
      data: {
        userId: user.id,
        amount: amount / 100,
        plan,
        razorpayOrderId: order.id,
        status: "pending",
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Error creating payment order:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
  */
}

