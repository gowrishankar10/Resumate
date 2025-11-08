require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { MongoClient, ObjectId } = require("mongodb");

const prisma = new PrismaClient();

async function createDummyResume() {
  try {
    // First, get a test user
    const user = await prisma.user.findUnique({
      where: { email: "test@example.com" },
    });

    if (!user) {
      console.log("❌ Test user not found. Please create a user first.");
      return;
    }

    const dummyResume = {
      userId: user.id,
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "+1-555-123-4567",
      title: "Senior Software Engineer",
      summary: "Experienced software engineer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering scalable web applications and leading cross-functional teams.",
      skills: [
        "JavaScript",
        "TypeScript",
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "PostgreSQL",
        "AWS",
        "Docker",
        "Git",
        "REST APIs",
        "GraphQL"
      ],
      education: [
        {
          degree: "Bachelor of Science in Computer Science",
          institution: "University of Technology",
          year: "2018"
        }
      ],
      experience: [
        {
          title: "Senior Software Engineer",
          company: "TechCorp Inc.",
          duration: "2021-01 - Present",
          description: "Led development of microservices architecture serving 1M+ users. Implemented CI/CD pipelines reducing deployment time by 60%. Mentored team of 5 junior developers."
        },
        {
          title: "Software Engineer",
          company: "StartupXYZ",
          duration: "2019-06 - 2020-12",
          description: "Built responsive web applications using React and Node.js. Optimized database queries improving performance by 40%. Collaborated with product team on feature development."
        },
        {
          title: "Junior Developer",
          company: "WebDev Solutions",
          duration: "2018-07 - 2019-05",
          description: "Developed and maintained client websites. Fixed bugs and implemented new features. Learned best practices in software development."
        }
      ],
      projects: [
        {
          name: "E-Commerce Platform",
          description: "Full-stack e-commerce solution with payment integration",
          technologies: ["React", "Node.js", "MongoDB", "Stripe API"]
        },
        {
          name: "Task Management App",
          description: "Real-time collaborative task management application",
          technologies: ["React", "Socket.io", "Express", "PostgreSQL"]
        }
      ],
      certifications: [
        {
          name: "AWS Certified Solutions Architect",
          issuer: "Amazon Web Services",
          date: "2022"
        }
      ],
      template: "classic",
      isPremiumTemplate: false,
      status: "draft"
    };

    // Try Prisma first
    try {
      const resume = await prisma.resume.create({
        data: dummyResume,
      });
      console.log("✅ Dummy resume created successfully with Prisma!");
      console.log(`📄 Resume ID: ${resume.id}`);
      console.log(`👤 Name: ${resume.name}`);
      console.log(`📧 Email: ${resume.email}`);
      console.log(`📝 Status: ${resume.status}`);
    } catch (prismaError) {
      if (prismaError.code === 'P2031') {
        // Use MongoDB native driver as fallback
        console.log("Using MongoDB native driver fallback...");
        const client = new MongoClient(process.env.DATABASE_URL);
        await client.connect();
        const db = client.db();
        const resumesCollection = db.collection('resumes');
        
        const resumeDoc = {
          ...dummyResume,
          userId: new ObjectId(user.id),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        
        const result = await resumesCollection.insertOne(resumeDoc);
        await client.close();
        
        console.log("✅ Dummy resume created successfully with MongoDB!");
        console.log(`📄 Resume ID: ${result.insertedId}`);
        console.log(`👤 Name: ${dummyResume.name}`);
        console.log(`📧 Email: ${dummyResume.email}`);
        console.log(`📝 Status: ${dummyResume.status}`);
      } else {
        throw prismaError;
      }
    }
  } catch (error) {
    console.error("❌ Error creating dummy resume:", error);
  } finally {
    await prisma.$disconnect();
  }
}

createDummyResume();

