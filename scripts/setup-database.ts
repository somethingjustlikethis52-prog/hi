import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

async function setupDatabase() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error('❌ DATABASE_URL not found in .env.local');
    console.log('\n📋 Setup Instructions:');
    console.log('1. Create a Neon Postgres database at https://console.neon.tech');
    console.log('2. Copy the connection string');
    console.log('3. Add it to .env.local as DATABASE_URL');
    console.log('4. Run this script again: npm run setup-db');
    process.exit(1);
  }

  console.log('🔌 Connecting to database...');
  const sql = neon(connectionString);

  try {
    console.log('📦 Creating orders table...');
    await sql`
      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        child_name TEXT NOT NULL,
        child_age INTEGER NOT NULL,
        achievement TEXT NOT NULL,
        pet_or_wish TEXT,
        email TEXT NOT NULL,
        add_call BOOLEAN DEFAULT FALSE,
        add_second_child BOOLEAN DEFAULT FALSE,
        second_child_name TEXT,
        second_child_age INTEGER,
        total_amount DECIMAL(10, 2) NOT NULL,
        currency TEXT DEFAULT 'USD',
        payment_status TEXT DEFAULT 'pending',
        waffo_order_id TEXT,
        checkout_session_id TEXT,
        video_url TEXT,
        video_expires_at TEXT,
        delivered_at TEXT,
        retry_count INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    console.log('✅ Database setup complete!');
    console.log('\n📊 Table schema:');
    const tableInfo = await sql`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'orders'
      ORDER BY ordinal_position
    `;
    console.table(tableInfo);
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  }
}

setupDatabase();
