
import 'dotenv/config';
import sql from './configs/db.js';

try {
  await sql`
    CREATE TABLE IF NOT EXISTS creations (
      id SERIAL PRIMARY KEY,
      user_id VARCHAR(255) NOT NULL,
      prompt TEXT,
      content TEXT,
      type VARCHAR(100) NOT NULL,
      publish BOOLEAN DEFAULT FALSE,
      likes TEXT[] DEFAULT ARRAY[]::TEXT[],
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `;

  console.log('Success! Creations table created.');
} catch (error) {
  console.error('Table creation failed:', error.message);
}
