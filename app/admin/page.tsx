"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export default function AdminPanel() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [adminKey, setAdminKey] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [stats, setStats] = useState<any>(null);

  const loadStats = async () => {
    if (!adminKey) return;
    try {
      const res = await fetch("/api/admin/stats?key=" + adminKey);
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Error loading stats:", error);
    }
  };

  useEffect(() => {
    const key = searchParams.get("key");
    if (key && key === process.env.NEXT_PUBLIC_ADMIN_KEY) {
      setAuthenticated(true);
      setAdminKey(key);
      loadStats();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleLogin = () => {
    if (adminKey === process.env.NEXT_PUBLIC_ADMIN_KEY) {
      setAuthenticated(true);
      router.push(`/admin?key=${adminKey}`);
      loadStats();
    } else {
      alert("Invalid admin key");
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-8 w-full max-w-md"
        >
          <h1 className="text-2xl font-bold mb-4 font-heading text-center">Admin Access</h1>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Admin Key</label>
              <input
                type="password"
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                placeholder="Enter admin key"
              />
            </div>
            <Button onClick={handleLogin} className="w-full">
              Access Admin Panel
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 font-heading gradient-text">Admin Panel</h1>
          <p className="text-lg text-gray-600">Manage ResuMate platform</p>
        </div>

        {stats && (
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="glass rounded-xl p-6">
              <div className="text-3xl font-bold gradient-text mb-2">{stats.totalUsers || 0}</div>
              <div className="text-sm text-gray-600">Total Users</div>
            </div>
            <div className="glass rounded-xl p-6">
              <div className="text-3xl font-bold gradient-text mb-2">{stats.totalResumes || 0}</div>
              <div className="text-sm text-gray-600">Total Resumes</div>
            </div>
            <div className="glass rounded-xl p-6">
              <div className="text-3xl font-bold gradient-text mb-2">{stats.premiumUsers || 0}</div>
              <div className="text-sm text-gray-600">Premium Users</div>
            </div>
            <div className="glass rounded-xl p-6">
              <div className="text-3xl font-bold gradient-text mb-2">₹{stats.totalRevenue || 0}</div>
              <div className="text-sm text-gray-600">Total Revenue</div>
            </div>
          </div>
        )}

        <div className="glass rounded-2xl p-6">
          <h2 className="text-2xl font-semibold mb-4 font-heading">Platform Management</h2>
          <div className="space-y-4">
            <Button onClick={loadStats}>Refresh Stats</Button>
            <p className="text-sm text-gray-600">More admin features coming soon...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
