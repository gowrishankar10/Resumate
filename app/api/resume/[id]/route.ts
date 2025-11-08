import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Try Prisma first, fallback to MongoDB native driver if replica set error
    try {
      const resume = await prisma.resume.findFirst({
        where: {
          id,
          userId: user.id,
        },
      });

      if (!resume) {
        return NextResponse.json({ error: "Resume not found" }, { status: 404 });
      }

      return NextResponse.json({ resume });
    } catch (prismaError: any) {
      // If it's a transaction error, try using MongoDB native driver as fallback
      if (prismaError.code === 'P2031') {
        console.error("Prisma transaction error, trying alternative method...");
        const { MongoClient, ObjectId } = await import('mongodb');
        const client = new MongoClient(process.env.DATABASE_URL!);
        await client.connect();
        const db = client.db();
        const resumesCollection = db.collection('resumes');
        
        const resume = await resumesCollection.findOne({
          _id: new ObjectId(id),
          userId: new ObjectId(user.id),
        });
        
        await client.close();
        
        if (!resume) {
          return NextResponse.json({ error: "Resume not found" }, { status: 404 });
        }
        
        return NextResponse.json({ 
          resume: {
            ...resume,
            id: resume._id.toString(),
            _id: resume._id.toString(),
            userId: user.id,
          }
        });
      }
      throw prismaError;
    }
  } catch (error: any) {
    console.error("Error fetching resume:", error);
    return NextResponse.json({ 
      error: "Failed to fetch resume",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();
    const { template, isPremiumTemplate, status, ...resumeData } = data;

    // Ensure all array fields are properly formatted
    const sanitizedData = {
      ...resumeData,
      skills: Array.isArray(resumeData.skills) ? resumeData.skills : [],
      experience: Array.isArray(resumeData.experience) ? resumeData.experience : [],
      education: Array.isArray(resumeData.education) ? resumeData.education : [],
      projects: Array.isArray(resumeData.projects) ? resumeData.projects : [],
      certifications: Array.isArray(resumeData.certifications) ? resumeData.certifications : [],
    };

    // Check if resume exists and belongs to user
    const existingResume = await prisma.resume.findFirst({
      where: {
        id,
        userId: user.id,
      },
    }).catch(async () => {
      // Fallback to MongoDB if Prisma fails
      const { MongoClient, ObjectId } = await import('mongodb');
      const client = new MongoClient(process.env.DATABASE_URL!);
      await client.connect();
      const db = client.db();
      const resumesCollection = db.collection('resumes');
      const resume = await resumesCollection.findOne({
        _id: new ObjectId(id),
        userId: new ObjectId(user.id),
      });
      await client.close();
      return resume;
    });

    if (!existingResume) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

          // All templates are free now - no premium check needed

    // Try Prisma first, fallback to MongoDB native driver if replica set error
    try {
      // Only include fields that exist in the Prisma schema
      const prismaData: any = {
        name: sanitizedData.name,
        email: sanitizedData.email,
        phone: sanitizedData.phone !== undefined ? sanitizedData.phone : null,
        title: sanitizedData.title !== undefined ? sanitizedData.title : null,
        summary: sanitizedData.summary !== undefined ? sanitizedData.summary : null,
        skills: sanitizedData.skills,
        education: sanitizedData.education,
        experience: sanitizedData.experience,
        projects: sanitizedData.projects,
        certifications: sanitizedData.certifications,
        template: template || (existingResume as any).template || "classic",
        isPremiumTemplate: isPremiumTemplate !== undefined ? isPremiumTemplate : (existingResume as any).isPremiumTemplate || false,
        status: status || (existingResume as any).status || "draft",
      };
      
      // Remove undefined fields
      Object.keys(prismaData).forEach(key => {
        if (prismaData[key] === undefined) {
          delete prismaData[key];
        }
      });
      
      console.log("Prisma update data:", JSON.stringify(prismaData, null, 2));
      
      const resume = await prisma.resume.update({
        where: { id },
        data: prismaData,
      });

      return NextResponse.json({ resume });
    } catch (prismaError: any) {
      // If it's a transaction error, try using MongoDB native driver as fallback
      if (prismaError.code === 'P2031') {
        console.error("Prisma transaction error, trying alternative method...");
        const { MongoClient, ObjectId } = await import('mongodb');
        const client = new MongoClient(process.env.DATABASE_URL!);
        await client.connect();
        const db = client.db();
        const resumesCollection = db.collection('resumes');
        
        const updateDoc = {
          ...sanitizedData,
          template: template || (existingResume as any).template,
          isPremiumTemplate: isPremiumTemplate !== undefined ? isPremiumTemplate : (existingResume as any).isPremiumTemplate,
          status: status || (existingResume as any).status || "draft",
          updatedAt: new Date(),
        };
        
        await resumesCollection.updateOne(
          { _id: new ObjectId(id), userId: new ObjectId(user.id) },
          { $set: updateDoc }
        );
        
        const updatedResume = await resumesCollection.findOne({ _id: new ObjectId(id) });
        await client.close();
        
        return NextResponse.json({ 
          resume: {
            ...updatedResume,
            id: updatedResume?._id.toString(),
            _id: updatedResume?._id.toString(),
            userId: user.id,
          }
        });
      }
      throw prismaError;
    }
  } catch (error: any) {
    console.error("Error updating resume:", error);
    return NextResponse.json({ 
      error: "Failed to update resume",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const resume = await prisma.resume.findFirst({
      where: {
        id,
        userId: user.id,
      },
    });

    if (!resume) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    await prisma.resume.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting resume:", error);
    return NextResponse.json({ error: "Failed to delete resume" }, { status: 500 });
  }
}

