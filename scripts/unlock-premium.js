require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { MongoClient, ObjectId } = require("mongodb");

const prisma = new PrismaClient();

async function unlockPremium() {
  try {
    // Get email from command line or use a default
    const email = process.argv[2] || process.env.ADMIN_EMAIL || "test@example.com";
    
    console.log(`🔓 Unlocking premium access for: ${email}\n`);

    // Try Prisma first
    try {
      const user = await prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        console.log(`❌ User not found: ${email}`);
        console.log("\n💡 Available users:");
        const allUsers = await prisma.user.findMany({
          select: { email: true, name: true, isPremium: true },
        });
        allUsers.forEach(u => {
          console.log(`   - ${u.email} (${u.name || 'No name'}) - Premium: ${u.isPremium ? 'Yes' : 'No'}`);
        });
        return;
      }

      if (user.isPremium) {
        console.log(`✅ User ${email} already has premium access!`);
        return;
      }

      const updatedUser = await prisma.user.update({
        where: { email },
        data: {
          isPremium: true,
          premiumExpiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
        },
      });

      console.log(`✅ Premium access unlocked successfully!`);
      console.log(`📧 Email: ${updatedUser.email}`);
      console.log(`👤 Name: ${updatedUser.name || 'N/A'}`);
      console.log(`⭐ Premium Status: ${updatedUser.isPremium ? 'Active' : 'Inactive'}`);
      console.log(`📅 Premium Expires: ${updatedUser.premiumExpiresAt ? new Date(updatedUser.premiumExpiresAt).toLocaleDateString() : 'Never'}`);
      console.log(`\n🎉 You now have access to the Executive template!`);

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

        if (user.isPremium) {
          console.log(`✅ User ${email} already has premium access!`);
          await client.close();
          return;
        }

        const result = await usersCollection.updateOne(
          { email },
          {
            $set: {
              isPremium: true,
              premiumExpiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
              updatedAt: new Date(),
            }
          }
        );

        await client.close();

        if (result.modifiedCount > 0) {
          console.log(`✅ Premium access unlocked successfully!`);
          console.log(`📧 Email: ${email}`);
          console.log(`\n🎉 You now have access to the Executive template!`);
        } else {
          console.log(`❌ Failed to update user`);
        }
      } else {
        throw prismaError;
      }
    }
  } catch (error) {
    console.error("❌ Error unlocking premium:", error);
  } finally {
    await prisma.$disconnect();
  }
}

unlockPremium();

