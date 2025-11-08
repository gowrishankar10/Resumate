import OpenAI from "openai";

// Lazy initialization - don't throw at module load time
let openaiInstance: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openaiInstance) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY is not set. Please add it to your .env file.");
    }
    openaiInstance = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openaiInstance;
}

export const openai = {
  get chat() {
    return getOpenAIClient().chat;
  }
};

export async function generateSummary(experience: any[], skills: string[]) {
  try {
    const prompt = `Based on the following professional experience and skills, generate a concise professional summary (2-3 sentences) for a resume:

Experience: ${JSON.stringify(experience)}
Skills: ${skills.join(", ")}

Generate a professional, compelling summary that highlights key achievements and expertise.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 150,
    });

    return completion.choices[0]?.message?.content || "";
  } catch (error) {
    console.error("Error generating summary:", error);
    return "";
  }
}

export async function suggestBulletPoints(role: string, company: string, description: string) {
  try {
    const prompt = `For this work experience, generate 3-4 professional bullet points that are:
- Action-oriented (start with strong verbs)
- Quantifiable (include numbers/metrics when possible)
- Impact-focused (show results)

Role: ${role}
Company: ${company}
Current Description: ${description}

Generate improved bullet points (one per line, without bullets):`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 200,
    });

    const content = completion.choices[0]?.message?.content || "";
    return content.split("\n").filter(line => line.trim());
  } catch (error) {
    console.error("Error suggesting bullet points:", error);
    return [];
  }
}

export async function customizeResumeForJD(jobDescription: string, userProfile: any) {
  try {
    // Validate inputs
    if (!jobDescription || typeof jobDescription !== 'string') {
      throw new Error("Job description must be a non-empty string");
    }
    
    if (!userProfile || typeof userProfile !== 'object') {
      throw new Error("User profile must be an object");
    }

    // Check if OpenAI API key is set
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY environment variable is not set");
    }

    const prompt = `You are an expert ATS-optimized resume builder.

Given:
1️⃣ A Job Description (JD)
2️⃣ A User Profile (their existing resume or LinkedIn text)

👉 Task:
- Analyze the JD to extract role title, key skills, and keywords.
- Rewrite and tailor the user's profile content to perfectly match the JD.
- Use strong action verbs, measurable impact, and relevant keywords.
- Keep it professional, concise, and aligned with ATS standards.
- Format the result as clean structured JSON (no markdown, no commentary).
- Each bullet ≤ 20 words, focus on results and responsibilities relevant to JD.

<JOB_DESCRIPTION>
${jobDescription}
</JOB_DESCRIPTION>

<USER_PROFILE>
${JSON.stringify(userProfile, null, 2)}
</USER_PROFILE>

Output ONLY valid JSON in this exact structure (no markdown, no code blocks, no explanations):
{
  "header": {
    "name": "",
    "title": "",
    "location": "",
    "contact": ["email", "phone", "linkedin"]
  },
  "summary": "2–3 lines highlighting JD keywords and achievements",
  "skills": ["Skill1", "Skill2", "Skill3"],
  "experience": [
    {
      "company": "",
      "role": "",
      "start": "YYYY-MM",
      "end": "YYYY-MM or Present",
      "bullets": ["Achievement 1", "Achievement 2", "Achievement 3"]
    }
  ],
  "projects": [
    {
      "name": "",
      "one_liner": "",
      "technologies": [""],
      "impact": ""
    }
  ],
  "education": [
    {
      "degree": "",
      "school": "",
      "year": ""
    }
  ],
  "match_score": 0
}

Generate the customized resume JSON now:`;

    let completion;
    try {
      completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an expert ATS resume optimizer. Always respond with valid JSON only, no markdown formatting."
          },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 2000,
      });
    } catch (openaiError: any) {
      console.error("OpenAI API error:", openaiError);
      // If gpt-4o-mini is not available, fallback to gpt-3.5-turbo
      if (openaiError.message?.includes("model") || openaiError.code === "model_not_found" || openaiError.code === "invalid_api_key") {
        console.log("Falling back to gpt-3.5-turbo");
        // Note: gpt-3.5-turbo doesn't support response_format, so we'll parse manually
        completion = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content: "You are an expert ATS resume optimizer. Always respond with valid JSON only, no markdown formatting, no code blocks, just pure JSON."
            },
            { role: "user", content: prompt + "\n\nIMPORTANT: Respond with ONLY valid JSON, no markdown, no explanations, no code blocks." }
          ],
          temperature: 0.7,
          max_tokens: 2000,
        });
      } else {
        throw openaiError;
      }
    }

    const content = completion.choices[0]?.message?.content || "{}";
    
    // Parse and validate JSON
    let resumeData;
    try {
      resumeData = JSON.parse(content);
    } catch (parseError) {
      // If JSON parsing fails, try to extract JSON from markdown code blocks
      const jsonMatch = content.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/) || content.match(/(\{[\s\S]*\})/);
      if (jsonMatch) {
        resumeData = JSON.parse(jsonMatch[1]);
      } else {
        throw new Error("Failed to parse AI response as JSON");
      }
    }

    // Calculate match score based on keyword overlap
    const jdLower = jobDescription.toLowerCase();
    const skillsLower = (resumeData.skills || []).map((s: string) => s.toLowerCase());
    const summaryLower = (resumeData.summary || "").toLowerCase();
    
    const jdKeywords = jdLower.match(/\b\w{4,}\b/g) || [];
    const matchedKeywords = jdKeywords.filter((keyword: string) => 
      skillsLower.some((skill: string) => skill.includes(keyword)) ||
      summaryLower.includes(keyword)
    );
    
    const matchScore = Math.min(100, Math.round((matchedKeywords.length / Math.max(jdKeywords.length, 1)) * 100));
    resumeData.match_score = matchScore;

    return resumeData;
  } catch (error) {
    console.error("Error customizing resume:", error);
    throw error;
  }
}

