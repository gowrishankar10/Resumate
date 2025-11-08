import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email, and password required" }, { status: 400 });
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user using $transaction with skipLocked to avoid replica set requirement
    // Or use create directly - Prisma should handle simple creates without transactions
    try {
      const user = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
      });

      return NextResponse.json({ message: "User created successfully", userId: user.id });
    } catch (prismaError: any) {
      // If it's a transaction error, try using MongoDB native driver as fallback
      if (prismaError.code === 'P2031') {
        console.error("Prisma transaction error, trying alternative method...");
        // Use raw MongoDB query as fallback
        const { MongoClient } = await import('mongodb');
        const client = new MongoClient(process.env.DATABASE_URL!);
        await client.connect();
        const db = client.db();
        const usersCollection = db.collection('users');
        
        const result = await usersCollection.insertOne({
          name,
          email,
          password: hashedPassword,
          role: 'user',
          isPremium: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
        
        await client.close();
        
        return NextResponse.json({ 
          message: "User created successfully", 
          userId: result.insertedId.toString() 
        });
      }
      throw prismaError;
    }
  } catch (error: any) {
    console.error("Sign up error:", error);
    return NextResponse.json({ 
      error: "Failed to create user", 
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }
}

