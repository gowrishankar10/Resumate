import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { customizeResumeForJD } from "@/lib/openai";

export async function POST(req: NextRequest) {
  // AI features temporarily disabled
  return NextResponse.json({ 
    error: "AI features are temporarily unavailable",
    message: "AI resume customization is currently disabled. Please customize your resume manually.",
    code: "AI_DISABLED"
  }, { status: 503 });
  
  /* Original AI code - disabled
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { jobDescription, userProfile } = body;

    if (!jobDescription || !userProfile) {
      return NextResponse.json({ 
        error: "Job description and user profile are required",
        received: {
          hasJobDescription: !!jobDescription,
          hasUserProfile: !!userProfile
        }
      }, { status: 400 });
    }

    // Validate OpenAI API key
    if (!process.env.OPENAI_API_KEY) {
      console.error("OPENAI_API_KEY is not set");
      return NextResponse.json({ 
        error: "OpenAI API key is not configured",
        details: "Please set OPENAI_API_KEY in your environment variables"
      }, { status: 500 });
    }

    const customizedResume = await customizeResumeForJD(jobDescription, userProfile);

    return NextResponse.json(customizedResume);
  } catch (error: any) {
    console.error("Error customizing resume:", error);
    
    // Handle specific OpenAI API errors
    if (error.status === 429 || error.code === 'insufficient_quota') {
      return NextResponse.json({ 
        error: "OpenAI API quota exceeded",
        message: "You've exceeded your OpenAI API quota. Please check your billing or add credits at https://platform.openai.com/account/billing",
        code: "QUOTA_EXCEEDED"
      }, { status: 429 });
    }
    
    if (error.status === 401 || error.code === 'invalid_api_key') {
      return NextResponse.json({ 
        error: "Invalid API key",
        message: "Your OpenAI API key is invalid. Please check your .env file.",
        code: "INVALID_API_KEY"
      }, { status: 401 });
    }

    return NextResponse.json({ 
      error: "Failed to customize resume",
      message: error.message || "An unexpected error occurred",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }
  */
}

