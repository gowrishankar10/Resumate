import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function getPrismaClient() {
  // Check DATABASE_URL at runtime
  const databaseUrl = process.env.DATABASE_URL;
  
  if (!databaseUrl) {
    const envKeys = Object.keys(process.env).filter(k => 
      k.includes('DATABASE') || k.includes('MONGO') || k.includes('DB')
    );
    console.error('⚠️ DATABASE_URL is not set at runtime.');
    console.error('Available env vars:', envKeys);
    console.error('All DATABASE* vars:', 
      Object.keys(process.env)
        .filter(k => k.toLowerCase().includes('database') || k.toLowerCase().includes('mongo'))
        .map(k => `${k}=${process.env[k]?.substring(0, 20)}...`)
    );
    throw new Error('DATABASE_URL environment variable is not set. Please restart the server after adding DATABASE_URL to .env');
  }
  
  // Validate connection string format
  if (!databaseUrl.startsWith('mongodb://') && !databaseUrl.startsWith('mongodb+srv://')) {
    console.error('⚠️ Invalid DATABASE_URL format. Must start with mongodb:// or mongodb+srv://');
    throw new Error('Invalid DATABASE_URL format');
  }
  
  const client = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });
  
  // Test connection on initialization
  client.$connect()
    .then(() => {
      console.log('✅ Prisma: Connected to MongoDB successfully');
    })
    .catch((error) => {
      console.error('❌ Prisma: Failed to connect to MongoDB');
      console.error('Error:', error.message);
      // Don't throw here - let it fail on first query
    });
  
  return client;
}

// Lazy initialization - only create client when first accessed
export const prisma = globalForPrisma.prisma ?? getPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

// Graceful shutdown
if (typeof process !== 'undefined') {
  process.on('beforeExit', async () => {
    await prisma.$disconnect();
  });
}

