// vercel-build.js - Build script for Vercel deployment

const fs = require('fs');
const path = require('path');

console.log('🔨 Starting Vercel build process...\n');

// Check if frontend package.json exists
const frontendPackageJson = path.join(__dirname, 'frontend', 'package.json');
if (!fs.existsSync(frontendPackageJson)) {
  console.log('⚠️  Frontend package.json not found. Creating build structure...');
}

// Check if backend package.json exists
const backendPackageJson = path.join(__dirname, 'backend', 'package.json');
if (!fs.existsSync(backendPackageJson)) {
  console.log('⚠️  Backend package.json not found.');
}

// Create necessary directories
const dirsToCreate = [
  'frontend/build',
  'backend/logs',
  '.vercel'
];

dirsToCreate.forEach(dir => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✓ Created directory: ${dir}`);
  }
});

// Update environment setup
const envFile = path.join(__dirname, '.env.local');
if (!fs.existsSync(envFile)) {
  const envContent = `REACT_APP_API_URL=https://${process.env.VERCEL_URL || 'localhost:5000'}/api
NODE_ENV=production
`;
  fs.writeFileSync(envFile, envContent);
  console.log('✓ Created .env.local file');
}

console.log('\n✓ Build preparation completed successfully!\n');
