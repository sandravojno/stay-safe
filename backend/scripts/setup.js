#!/usr/bin/env node

/**
 * Setup script for StaySafe Backend
 * This script helps set up the development environment
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envExample = `# Server Configuration
PORT=3001

# Blockchain Configuration
RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000

# For Hardhat deployment (optional)
PRIVATE_KEY=your_private_key_here
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/your_infura_key

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
`;

function setup() {
  console.log('🚀 Setting up StaySafe Backend...\n');

  const envPath = path.join(__dirname, '..', '.env');

  // Check if .env already exists
  if (fs.existsSync(envPath)) {
    console.log('⚠️  .env file already exists. Skipping...\n');
  } else {
    // Create .env from example
    fs.writeFileSync(envPath, envExample);
    console.log('✅ Created .env file\n');
  }

  console.log('📝 Next steps:');
  console.log('1. Edit .env file with your configuration');
  console.log('2. Run: npm install');
  console.log('3. Run: npm run dev');
  console.log('\n💡 For blockchain integration:');
  console.log('1. Run: npm run node (in one terminal)');
  console.log('2. Run: npm run deploy:local (in another terminal)');
  console.log('3. Update CONTRACT_ADDRESS in .env\n');
}

setup();

