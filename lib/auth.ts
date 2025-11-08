import { authOptions } from "@/lib/auth-config";
import NextAuth from "next-auth";

// For NextAuth v5, use the auth() function
const { handlers, auth } = NextAuth(authOptions);

// Export auth function for use in API routes
export { auth };

export async function getSession() {
  try {
    // NextAuth v5 uses auth() instead of getServerSession
    return await auth();
  } catch (error) {
    console.error("Error getting session:", error);
    return null;
  }
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session?.user?.id) return null;
  
  // Fetch full user from database
  const { prisma } = await import("@/lib/prisma");
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });
  
  return user;
}
