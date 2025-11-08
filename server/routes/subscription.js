const express = require("express");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const User = require("../models/User");
const PaymentLog = require("../models/PaymentLog");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

// Create checkout session
router.post("/create-checkout-session", authenticate, async (req, res) => {
  try {
    const { plan } = req.body; // "monthly" or "yearly"

    if (!plan || !["monthly", "yearly"].includes(plan)) {
      return res.status(400).json({ message: "Invalid plan" });
    }

    const priceId = plan === "monthly" 
      ? process.env.STRIPE_MONTHLY_PRICE_ID 
      : process.env.STRIPE_YEARLY_PRICE_ID;

    // Get or create Stripe customer
    let customerId;
    const user = await User.findById(req.user._id);
    
    if (user.subscription?.stripeCustomerId) {
      customerId = user.subscription.stripeCustomerId;
    } else {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { userId: user._id.toString() },
      });
      customerId = customer.id;
      
      user.subscription = user.subscription || {};
      user.subscription.stripeCustomerId = customerId;
      await user.save();
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.FRONTEND_URL || "http://localhost:3000"}/dashboard?success=true`,
      cancel_url: `${process.env.FRONTEND_URL || "http://localhost:3000"}/dashboard?canceled=true`,
      metadata: {
        userId: user._id.toString(),
        plan,
      },
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    res.status(500).json({ message: "Error creating checkout session", error: error.message });
  }
});

// Webhook handler for Stripe
router.post("/webhook", express.raw({ type: "application/json" }), async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    
    // Update user subscription
    const user = await User.findById(session.metadata.userId);
    if (user) {
      const expiresAt = new Date();
      if (session.metadata.plan === "monthly") {
        expiresAt.setMonth(expiresAt.getMonth() + 1);
      } else {
        expiresAt.setFullYear(expiresAt.getFullYear() + 1);
      }

      user.subscription = {
        isActive: true,
        plan: session.metadata.plan,
        expiresAt,
        stripeCustomerId: session.customer,
      };
      await user.save();

      // Log payment
      const amount = session.metadata.plan === "monthly" ? 99 : 999;
      await PaymentLog.create({
        userId: user._id,
        amount,
        plan: session.metadata.plan,
        stripePaymentId: session.payment_intent || session.id,
        status: "success",
      });
    }
  }

  res.json({ received: true });
});

// Get subscription status
router.get("/status", authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ subscription: user.subscription });
  } catch (error) {
    res.status(500).json({ message: "Error fetching subscription", error: error.message });
  }
});

module.exports = router;

