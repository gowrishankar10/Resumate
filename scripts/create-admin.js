const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const prisma = new PrismaClient();

async function createAdmin() {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@resumate.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

    // Check if admin already exists
    const existingAdmin = await prisma.user.findUnique({
      where: { email: adminEmail },
    });

    if (existingAdmin) {
      console.log('✅ Admin user already exists!');
      console.log(`Email: ${adminEmail}`);
      console.log(`Role: ${existingAdmin.role}`);
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // Create admin user
    let admin;
    try {
      admin = await prisma.user.create({
        data: {
          name: 'Admin',
          email: adminEmail,
          password: hashedPassword,
          role: 'admin',
          isPremium: true,
        },
      });
    } catch (prismaError) {
      // If it's a transaction error, use MongoDB native driver
      if (prismaError.code === 'P2031') {
        console.log('Using MongoDB native driver fallback...');
        const { MongoClient, ObjectId } = require('mongodb');
        const client = new MongoClient(process.env.DATABASE_URL);
        await client.connect();
        const db = client.db();
        const usersCollection = db.collection('users');
        
        const result = await usersCollection.insertOne({
          name: 'Admin',
          email: adminEmail,
          password: hashedPassword,
          role: 'admin',
          isPremium: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
        
        await client.close();
        
        admin = {
          id: result.insertedId.toString(),
          email: adminEmail,
          role: 'admin',
        };
      } else {
        throw prismaError;
      }
    }

    console.log('✅ Admin user created successfully!');
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);
    console.log(`Role: ${admin.role}`);
    console.log('\n⚠️  Please change the default password after first login!');
    console.log('\n📝 Access admin dashboard at: http://localhost:3000/admin/login');
  } catch (error) {
    console.error('❌ Error creating admin:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();

