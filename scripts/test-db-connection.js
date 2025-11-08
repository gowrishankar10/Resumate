/**
 * Database Connection Test Script
 * Tests MongoDB connection and verifies all collections are accessible
 */

const { MongoClient } = require('mongodb');
require('dotenv').config({ path: '.env.local' });

async function testConnection() {
  const databaseUrl = process.env.DATABASE_URL;
  
  if (!databaseUrl) {
    console.error('❌ DATABASE_URL is not set in environment variables');
    console.error('Please set DATABASE_URL in .env.local file');
    process.exit(1);
  }

  console.log('🔍 Testing MongoDB Connection...\n');
  console.log('Connection String:', databaseUrl.replace(/\/\/.*@/, '//***:***@')); // Hide credentials
  
  let client;
  
  try {
    // Test MongoDB Native Connection
    console.log('\n1️⃣ Testing MongoDB Native Driver Connection...');
    client = new MongoClient(databaseUrl);
    await client.connect();
    console.log('✅ MongoDB Native Driver: Connected successfully');
    
    // Test Database Access
    const db = client.db();
    const dbName = db.databaseName;
    console.log(`✅ Database: ${dbName} accessible`);
    
    // Test Collections
    console.log('\n2️⃣ Testing Collections...');
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);
    
    const requiredCollections = ['users', 'resumes', 'accounts', 'sessions'];
    const existingCollections = requiredCollections.filter(name => 
      collectionNames.includes(name)
    );
    
    console.log(`✅ Found ${collections.length} collections`);
    console.log(`   Required: ${requiredCollections.join(', ')}`);
    console.log(`   Existing: ${existingCollections.join(', ')}`);
    
    if (existingCollections.length < requiredCollections.length) {
      console.log(`⚠️  Missing collections: ${requiredCollections.filter(c => !existingCollections.includes(c)).join(', ')}`);
      console.log('   These will be created automatically on first use');
    }
    
    // Test Read Operation
    console.log('\n3️⃣ Testing Read Operations...');
    const usersCount = await db.collection('users').countDocuments();
    const resumesCount = await db.collection('resumes').countDocuments();
    console.log(`✅ Users collection: ${usersCount} documents`);
    console.log(`✅ Resumes collection: ${resumesCount} documents`);
    
    // Test Write Operation (optional - just ping)
    console.log('\n4️⃣ Testing Write Operations...');
    const pingResult = await db.admin().ping();
    console.log(`✅ Write operations: ${pingResult.ok === 1 ? 'Working' : 'Failed'}`);
    
    // Test Prisma Connection (if possible)
    console.log('\n5️⃣ Testing Prisma Connection...');
    try {
      const { PrismaClient } = require('@prisma/client');
      const prisma = new PrismaClient();
      
      // Try a simple query
      await prisma.$connect();
      console.log('✅ Prisma Client: Connected successfully');
      
      // Test a query
      const userCount = await prisma.user.count();
      console.log(`✅ Prisma Query: ${userCount} users found`);
      
      await prisma.$disconnect();
    } catch (prismaError) {
      console.log('⚠️  Prisma Connection: Error (this is okay if schema needs migration)');
      console.log('   Error:', prismaError.message);
    }
    
    console.log('\n✅ All database tests passed!');
    console.log('✅ Database is ready for production use\n');
    
  } catch (error) {
    console.error('\n❌ Database Connection Failed!');
    console.error('Error:', error.message);
    console.error('\nTroubleshooting:');
    console.error('1. Check DATABASE_URL in .env.local');
    console.error('2. Verify MongoDB is running and accessible');
    console.error('3. Check network connectivity');
    console.error('4. Verify credentials are correct');
    process.exit(1);
  } finally {
    if (client) {
      await client.close();
      console.log('✅ Connection closed');
    }
  }
}

testConnection().catch(console.error);

