require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { MongoClient, ObjectId } = require("mongodb");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function resetPassword() {
  try {
    const email = process.argv[2] || "gowrish982@gmail.com";
    const newPassword = process.argv[3] || "password123"; // Default password
    
    if (!email) {
      console.log("❌ Please provide an email address");
      console.log("Usage: node scripts/reset-password.js <email> [new-password]");
      return;
    }

    console.log(`🔐 Resetting password for: ${email}\n`);

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Try Prisma first
    try {
      const user = await prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        console.log(`❌ User not found: ${email}`);
        return;
      }

      await prisma.user.update({
        where: { email },
        data: {
          password: hashedPassword,
        },
      });

      console.log(`✅ Password reset successfully!`);
      console.log(`📧 Email: ${email}`);
      console.log(`🔑 New Password: ${newPassword}`);
      console.log(`\n💡 Please change this password after logging in for security.`);

    } catch (prismaError) {
      if (prismaError.code === 'P2031') {
        // Use MongoDB native driver as fallback
        console.log("Using MongoDB native driver fallback...");
        const client = new MongoClient(process.env.DATABASE_URL);
        await client.connect();
        const db = client.db();
        const usersCollection = db.collection('users');
        
        const user = await usersCollection.findOne({ email });
        
        if (!user) {
          console.log(`❌ User not found: ${email}`);
          await client.close();
          return;
        }

        await usersCollection.updateOne(
          { email },
          {
            $set: {
              password: hashedPassword,
              updatedAt: new Date(),
            }
          }
        );

        await client.close();

        console.log(`✅ Password reset successfully!`);
        console.log(`📧 Email: ${email}`);
        console.log(`🔑 New Password: ${newPassword}`);
        console.log(`\n💡 Please change this password after logging in for security.`);
      } else {
        throw prismaError;
      }
    }
  } catch (error) {
    console.error("❌ Error resetting password:", error);
  } finally {
    await prisma.$disconnect();
  }
}

resetPassword();

