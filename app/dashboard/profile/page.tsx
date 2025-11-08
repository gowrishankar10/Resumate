"use client";

import { useAuth } from "@/app/providers";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { user } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/auth/login");
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">Profile</h1>
        <p className="text-gray-600">Manage your account settings</p>
      </motion.div>

      <div className="glass rounded-xl p-8 max-w-2xl">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name
            </label>
            <div className="px-4 py-3 bg-gray-50 rounded-lg">
              {user?.name || "Not set"}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <div className="px-4 py-3 bg-gray-50 rounded-lg">
              {user?.email}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subscription Status
            </label>
            <div className="px-4 py-3 bg-gray-50 rounded-lg">
              {user?.subscription?.isActive ? (
                <div>
                  <span className="text-green-600 font-medium">Premium Active</span>
                  <p className="text-sm text-gray-600 mt-1">
                    Expires:{" "}
                    {user.subscription.expiresAt
                      ? new Date(user.subscription.expiresAt).toLocaleDateString()
                      : "N/A"}
                  </p>
                </div>
              ) : (
                <span className="text-gray-600">Free Plan</span>
              )}
            </div>
          </div>

          <Button onClick={handleLogout} variant="outline" className="w-full">
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}

