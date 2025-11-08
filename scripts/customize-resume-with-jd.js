require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { MongoClient, ObjectId } = require("mongodb");

const prisma = new PrismaClient();

// Sample Job Description for a Full-Stack Developer position
const jobDescription = `
Full-Stack Developer Position

We are seeking an experienced Full-Stack Developer to join our dynamic engineering team. 
The ideal candidate will have strong expertise in modern web technologies and a passion for 
building scalable, high-performance applications.

Key Responsibilities:
- Design and develop robust, scalable web applications using React, Node.js, and TypeScript
- Build and maintain RESTful APIs and microservices architecture
- Work with cloud platforms (AWS, Azure, or GCP) to deploy and manage applications
- Collaborate with cross-functional teams including product managers, designers, and other engineers
- Implement CI/CD pipelines for automated testing and deployment
- Optimize application performance and ensure high availability
- Write clean, maintainable code following best practices and design patterns
- Participate in code reviews and contribute to technical decision-making
- Mentor junior developers and share knowledge with the team

Required Skills:
- 5+ years of experience in full-stack development
- Strong proficiency in JavaScript/TypeScript, React, and Node.js
- Experience with databases (MongoDB, PostgreSQL, or similar)
- Knowledge of cloud platforms (AWS preferred)
- Experience with Docker and containerization
- Familiarity with CI/CD tools (Jenkins, GitHub Actions, or similar)
- Strong understanding of RESTful API design
- Experience with version control systems (Git)
- Excellent problem-solving and communication skills
- Bachelor's degree in Computer Science or related field

Preferred Qualifications:
- Experience with GraphQL
- Knowledge of microservices architecture
- Experience with Kubernetes
- Understanding of DevOps practices
- Previous experience in a startup environment
`;

async function customizeResume() {
  try {
    // Get the dummy resume we just created
    const resumeId = "690ef3fda85ab8c439de2b55";
    
    let resume;
    try {
      resume = await prisma.resume.findUnique({
        where: { id: resumeId },
      });
    } catch (error) {
      // Fallback to MongoDB
      const client = new MongoClient(process.env.DATABASE_URL);
      await client.connect();
      const db = client.db();
      const resumesCollection = db.collection('resumes');
      resume = await resumesCollection.findOne({
        _id: new ObjectId(resumeId),
      });
      await client.close();
      
      if (resume) {
        resume.id = resume._id.toString();
      }
    }

    if (!resume) {
      console.log("❌ Resume not found. Please create a resume first.");
      return;
    }

    console.log("📄 Found resume:", resume.name);
    console.log("🎯 Customizing resume for Full-Stack Developer position...\n");

    // Prepare user profile
    const userProfile = {
      name: resume.name,
      title: resume.title,
      summary: resume.summary,
      skills: resume.skills || [],
      experience: resume.experience || [],
      projects: resume.projects || [],
      education: resume.education || [],
    };

    // Call the API
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const apiUrl = `${baseUrl}/api/ai/customize-resume`;

    console.log("📡 Calling customization API...");
    
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Note: In a real scenario, you'd need to authenticate
        // For this script, we'll need to handle auth or use a test endpoint
      },
      body: JSON.stringify({
        jobDescription,
        userProfile,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("❌ API Error:", error);
      console.log("\n💡 Note: This script requires authentication.");
      console.log("💡 You can test the customization feature through the UI at:");
      console.log("   http://localhost:3000/dashboard/builder?resume=" + resumeId);
      return;
    }

    const customized = await response.json();
    
    console.log("✅ Resume customized successfully!\n");
    console.log("📊 Match Score:", customized.match_score + "%\n");
    console.log("📝 Customized Summary:");
    console.log(customized.summary + "\n");
    console.log("🛠️  Updated Skills:");
    console.log(customized.skills.join(", ") + "\n");
    console.log("💼 Updated Experience:");
    customized.experience?.forEach((exp, idx) => {
      console.log(`${idx + 1}. ${exp.role} at ${exp.company}`);
      console.log(`   Period: ${exp.start} - ${exp.end}`);
      console.log(`   Key Achievements:`);
      exp.bullets?.forEach(bullet => console.log(`   - ${bullet}`));
      console.log();
    });

    console.log("🎉 Customization complete!");
    console.log("\n💡 To see the full customized resume, visit:");
    console.log(`   http://localhost:3000/dashboard/builder?resume=${resumeId}`);
    console.log("   Then click 'Customize for Job' and paste the JD.");

  } catch (error) {
    console.error("❌ Error:", error.message);
    console.log("\n💡 Since this requires authentication, you can:");
    console.log("   1. Visit http://localhost:3000/dashboard/builder?resume=690ef3fda85ab8c439de2b55");
    console.log("   2. Click 'Customize for Job' button");
    console.log("   3. Paste the job description provided above");
  } finally {
    await prisma.$disconnect();
  }
}

// Display the job description
console.log("=".repeat(60));
console.log("JOB DESCRIPTION FOR FULL-STACK DEVELOPER");
console.log("=".repeat(60));
console.log(jobDescription);
console.log("=".repeat(60));
console.log("\n");

customizeResume();

