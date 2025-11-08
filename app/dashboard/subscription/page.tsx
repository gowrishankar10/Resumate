"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function SubscriptionPage() {
  // Payment features disabled
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-12 max-w-2xl text-center"
      >
        <div className="text-6xl mb-6">🚫</div>
        <h1 className="text-4xl font-bold mb-4 font-heading">Payment Features Disabled</h1>
        <p className="text-lg text-gray-600 mb-8">
          Payment and subscription features are currently disabled. All features are available for free.
        </p>
        <Link href="/dashboard">
          <Button>Go to Dashboard</Button>
        </Link>
      </motion.div>
    </div>
  );
}
