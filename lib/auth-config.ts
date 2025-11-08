import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

// Ensure DATABASE_URL is available
if (!process.env.DATABASE_URL) {
  console.error("⚠️ DATABASE_URL is not set in environment variables");
}

export const authOptions: NextAuthOptions = {
  // Disable adapter when using JWT strategy with credentials
  // adapter: PrismaAdapter(prisma) as any,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
    CredentialsProvider({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          console.error("Missing email or password");
          return null;
        }

        try {
          // Check if DATABASE_URL is available
          if (!process.env.DATABASE_URL) {
            console.error("DATABASE_URL not found in authorize function");
            return null;
          }

          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
          });

          if (!user) {
            console.error(`User not found: ${credentials.email}`);
            return null;
          }

          if (!user.password) {
            console.error(`User ${credentials.email} has no password (possibly signed up with Google)`);
            return null;
          }

          const isValid = await bcrypt.compare(credentials.password, user.password);

          if (!isValid) {
            console.error(`Invalid password for user: ${credentials.email}`);
            return null;
          }

          console.log(`✅ Successful authentication for user: ${credentials.email}`);
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image,
          };
        } catch (error: any) {
          console.error("Authorization error:", error);
          // Return null for any errors to avoid Configuration errors
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/auth/signin",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id },
        });
        if (dbUser) {
          token.isPremium = dbUser.isPremium;
          token.role = dbUser.role;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.isPremium = token.isPremium as boolean;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET || "fallback-secret-for-development-only",
  debug: process.env.NODE_ENV === 'development',
  // Add trustHost for NextAuth v5
  trustHost: true,
};
