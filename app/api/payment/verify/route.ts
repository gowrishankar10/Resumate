import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  // Payment features disabled
  return NextResponse.json({ 
    error: "Payment features are temporarily unavailable",
    message: "Payment features are currently disabled. All features are available for free."
  }, { status: 503 });
  
  /* Original payment verification code - disabled
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

    // Verify signature
    const text = `${razorpay_order_id}|${razorpay_payment_id}`;
    const signature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(text)
      .digest("hex");

    if (signature !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    // Update payment record
    const payment = await prisma.payment.updateMany({
      where: {
        razorpayOrderId: razorpay_order_id,
        userId: user.id,
      },
      data: {
        razorpayPaymentId: razorpay_payment_id,
        status: "completed",
      },
    });

    if (payment.count === 0) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    }

    // Get payment details to determine plan
    const paymentRecord = await prisma.payment.findFirst({
      where: {
        razorpayOrderId: razorpay_order_id,
        userId: user.id,
      },
    });

    // Update user premium status
    if (paymentRecord) {
      const expiryDate = paymentRecord.plan === "monthly" 
        ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        : null; // one-time = lifetime

      await prisma.user.update({
        where: { id: user.id },
        data: {
          isPremium: true,
          premiumExpiresAt: expiryDate,
          subscriptionPlan: paymentRecord.plan,
        },
      });
    }

    return NextResponse.json({ success: true, message: "Payment verified" });
  } catch (error) {
    console.error("Error verifying payment:", error);
    return NextResponse.json({ error: "Failed to verify payment" }, { status: 500 });
  }
  */
}

