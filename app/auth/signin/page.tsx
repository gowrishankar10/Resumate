"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { LogoText } from "@/components/LogoText";
import { motion } from "framer-motion";
import Link from "next/link";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      // Only log in development for debugging
      if (process.env.NODE_ENV === 'development') {
        console.log("Sign in result:", result);
      }
      
      if (result?.error) {
        // Only log error details in development, not the generic error type
        if (process.env.NODE_ENV === 'development' && result.error !== "CredentialsSignin") {
          console.error("Sign in error:", result.error);
        }
        // Provide user-friendly error messages
        let errorMessage = "Invalid email or password. Please check your credentials and try again.";
        
        // Handle different error types
        if (result.error === "CredentialsSignin") {
          errorMessage = "Invalid email or password. If you don't have an account, please sign up first.";
        } else if (result.error === "Configuration") {
          // Configuration error usually means missing secret or other config issue
          errorMessage = "Authentication configuration error. Please check your environment variables.";
        } else if (result.error.includes("Database")) {
          errorMessage = "Database connection error. Please contact support.";
        } else if (result.error.includes("Google")) {
          errorMessage = result.error;
        } else if (result.error) {
          // Try to use the error message if available
          errorMessage = result.error;
        }
        setError(errorMessage);
      } else if (result?.ok || result?.status === 200) {
        // Success - redirect to dashboard
        console.log("Sign in successful, redirecting...");
        window.location.href = "/dashboard/builder";
      } else {
        console.error("Unexpected result:", result);
        setError("Sign in failed. Please check your credentials and try again.");
      }
    } catch (error: any) {
      console.error("Sign in error:", error);
      setError(`Error: ${error?.message || "Failed to sign in"}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        const signInResult = await signIn("credentials", { email, password, redirect: false });
        if (signInResult?.ok || !signInResult?.error) {
          window.location.href = "/dashboard/builder";
        } else {
          alert(`Account created but sign in failed: ${signInResult.error}`);
        }
      } else {
        const error = await res.json();
        alert(error.error || "Sign up failed");
      }
    } catch (error) {
      console.error("Sign up error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-white to-primary/5 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <LogoText variant="default" showTagline={true} />
        </div>

        {!showSignUp ? (
          <>
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleEmailSignIn} className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                />
              </div>
              <Button type="submit" className="w-full whitespace-nowrap" disabled={loading}>
                <span className="whitespace-nowrap">{loading ? "Signing in..." : "Sign In"}</span>
              </Button>
            </form>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <Button
              onClick={() => signIn("google", { callbackUrl: "/dashboard/builder" })}
              variant="outline"
              className="w-full mb-4 whitespace-nowrap"
            >
              <span className="whitespace-nowrap">Continue with Google</span>
            </Button>

            <p className="text-center text-sm text-gray-600">
              Don&apos;t have an account?{" "}
              <button onClick={() => { setShowSignUp(true); setError(null); }} className="text-primary font-medium hover:underline">
                Sign up
              </button>
            </p>
          </>
        ) : (
          <>
            <form onSubmit={handleSignUp} className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                />
              </div>
              <Button type="submit" className="w-full whitespace-nowrap" disabled={loading}>
                <span className="whitespace-nowrap">{loading ? "Creating account..." : "Sign Up"}</span>
              </Button>
            </form>

            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <button onClick={() => { setShowSignUp(false); setError(null); }} className="text-primary font-medium hover:underline">
                Sign in
              </button>
            </p>
          </>
        )}
      </motion.div>
    </div>
  );
}

