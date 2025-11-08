import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { MongoClient } from "mongodb";

/**
 * Database Health Check Endpoint
 * Returns database connection status and basic stats
 */
export async function GET() {
  const startTime = Date.now();
  const health = {
    status: "healthy",
    timestamp: new Date().toISOString(),
    database: {
      connected: false,
      type: "mongodb",
      responseTime: 0,
      error: null as string | null,
    },
    collections: {
      users: 0,
      resumes: 0,
      accounts: 0,
      sessions: 0,
    },
    prisma: {
      connected: false,
      error: null as string | null,
    },
  };

  try {
    // Test Prisma Connection
    try {
      await prisma.$connect();
      health.prisma.connected = true;
      
      // Get collection counts
      health.collections.users = await prisma.user.count();
      health.collections.resumes = await prisma.resume.count();
      health.collections.accounts = await prisma.account.count();
      health.collections.sessions = await prisma.session.count();
      
      await prisma.$disconnect();
    } catch (prismaError: any) {
      health.prisma.connected = false;
      health.prisma.error = prismaError.message;
      
      // Fallback to MongoDB native driver
      if (process.env.DATABASE_URL) {
        try {
          const client = new MongoClient(process.env.DATABASE_URL);
          await client.connect();
          const db = client.db();
          
          health.database.connected = true;
          health.collections.users = await db.collection('users').countDocuments();
          health.collections.resumes = await db.collection('resumes').countDocuments();
          health.collections.accounts = await db.collection('accounts').countDocuments();
          health.collections.sessions = await db.collection('sessions').countDocuments();
          
          await client.close();
        } catch (mongoError: any) {
          health.database.connected = false;
          health.database.error = mongoError.message;
          health.status = "unhealthy";
        }
      } else {
        health.database.error = "DATABASE_URL not set";
        health.status = "unhealthy";
      }
    }

    const responseTime = Date.now() - startTime;
    health.database.responseTime = responseTime;

    if (!health.database.connected && !health.prisma.connected) {
      health.status = "unhealthy";
    }

    return NextResponse.json(health, {
      status: health.status === "healthy" ? 200 : 503,
    });
  } catch (error: any) {
    health.status = "unhealthy";
    health.database.error = error.message;
    return NextResponse.json(health, { status: 503 });
  }
}

