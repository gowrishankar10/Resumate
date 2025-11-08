import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Try Prisma first, fallback to MongoDB native driver if replica set error
    try {
      const resumes = await prisma.resume.findMany({
        where: { userId: user.id },
        orderBy: { updatedAt: "desc" },
      });

      return NextResponse.json({ resumes });
    } catch (prismaError: any) {
      // If it's a transaction error, try using MongoDB native driver as fallback
      if (prismaError.code === 'P2031') {
        console.error("Prisma transaction error, trying alternative method...");
        const { MongoClient, ObjectId } = await import('mongodb');
        const client = new MongoClient(process.env.DATABASE_URL!);
        await client.connect();
        const db = client.db();
        const resumesCollection = db.collection('resumes');
        
        const resumes = await resumesCollection
          .find({ userId: new ObjectId(user.id) })
          .sort({ updatedAt: -1 })
          .toArray();
        
        await client.close();
        
        const formattedResumes = resumes.map((resume: any) => ({
          ...resume,
          id: resume._id.toString(),
          _id: resume._id.toString(),
          userId: user.id,
        }));
        
        return NextResponse.json({ resumes: formattedResumes });
      }
      throw prismaError;
    }
  } catch (error: any) {
    console.error("Error fetching resumes:", error);
    return NextResponse.json({ 
      error: "Failed to fetch resumes",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();
    const { template, isPremiumTemplate, status, ...resumeData } = data;

    console.log("Received resume data:", JSON.stringify(resumeData, null, 2));

    // Ensure all array fields are properly formatted
    const sanitizedData: any = {
      name: resumeData.name || "",
      email: resumeData.email || "",
      phone: resumeData.phone || null,
      title: resumeData.title || null,
      summary: resumeData.summary || null,
      skills: Array.isArray(resumeData.skills) ? resumeData.skills : (resumeData.skills ? [resumeData.skills] : []),
      experience: Array.isArray(resumeData.experience) ? resumeData.experience : [],
      education: Array.isArray(resumeData.education) ? resumeData.education : [],
      projects: Array.isArray(resumeData.projects) ? resumeData.projects : [],
      certifications: Array.isArray(resumeData.certifications) ? resumeData.certifications : [],
    };
    
    // Validate required fields
    if (!sanitizedData.name || !sanitizedData.email) {
      return NextResponse.json({ 
        error: "Name and email are required",
        details: "Please provide both name and email"
      }, { status: 400 });
    }
    
    console.log("Sanitized data:", JSON.stringify(sanitizedData, null, 2));

    // All templates are free now - no premium check needed

    // Try Prisma first, fallback to MongoDB native driver if replica set error
    // Note: Using MongoDB fallback directly if Prisma client doesn't have status field
    try {
      // Only include fields that exist in the Prisma schema
      const prismaData = {
        userId: user.id,
        name: sanitizedData.name,
        email: sanitizedData.email,
        phone: sanitizedData.phone || null,
        title: sanitizedData.title || null,
        summary: sanitizedData.summary || null,
        skills: sanitizedData.skills,
        education: sanitizedData.education,
        experience: sanitizedData.experience,
        projects: sanitizedData.projects,
        certifications: sanitizedData.certifications,
        template: template || "classic",
        isPremiumTemplate: isPremiumTemplate || false,
        // Try without status first, if it fails, use MongoDB fallback
      };
      
      console.log("Prisma data:", JSON.stringify(prismaData, null, 2));
      
      const resume = await prisma.resume.create({
        data: prismaData,
      });

      // Update status separately if needed (after Prisma client is regenerated)
      // For now, use MongoDB fallback which supports status field
      return NextResponse.json({ resume });
    } catch (prismaError: any) {
      console.error("Prisma error:", prismaError);
      console.error("Prisma error code:", prismaError.code);
      console.error("Prisma error message:", prismaError.message);
      
      // If it's a transaction error or validation error (like missing status field), use MongoDB fallback
      if (prismaError.code === 'P2031' || prismaError.code === 'P2002' || prismaError.message?.includes('transaction') || prismaError.message?.includes('Unknown argument')) {
        console.error("Prisma transaction error, trying alternative method...");
        try {
          const { MongoClient, ObjectId } = await import('mongodb');
          const client = new MongoClient(process.env.DATABASE_URL!);
          await client.connect();
          const db = client.db();
          const resumesCollection = db.collection('resumes');
          
          const resumeDoc = {
            ...sanitizedData,
            userId: new ObjectId(user.id),
            template: template || "classic",
            isPremiumTemplate: isPremiumTemplate || false,
            status: status || "draft", // draft or published
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          
          const result = await resumesCollection.insertOne(resumeDoc);
          
          await client.close();
          
          // Fetch the created resume to return it
          const createdResume = {
            _id: result.insertedId.toString(),
            ...resumeDoc,
            id: result.insertedId.toString(),
            userId: user.id,
          };
          
          return NextResponse.json({ resume: createdResume });
        } catch (mongoError: any) {
          console.error("MongoDB fallback error:", mongoError);
          throw mongoError;
        }
      }
      // Re-throw Prisma errors so they're caught by outer catch
      throw prismaError;
    }
  } catch (error: any) {
    console.error("Error creating resume:", error);
    console.error("Error stack:", error.stack);
    console.error("Error code:", error.code);
    console.error("Error name:", error.name);
    
    // Ensure we always return a valid JSON response
    const errorResponse = {
      error: "Failed to create resume",
      message: error.message || "An unexpected error occurred",
      code: error.code || "UNKNOWN_ERROR",
      ...(process.env.NODE_ENV === 'development' && {
        details: error.message,
        stack: error.stack,
        name: error.name
      })
    };
    
    console.error("Returning error response:", errorResponse);
    
    return NextResponse.json(errorResponse, { status: 500 });
  }
}

