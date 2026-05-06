#!/usr/bin/env node

/**
 * Vercel Deployment Validator
 * Run this script to verify your project is ready for Vercel deployment
 */

const fs = require('fs');
const path = require('path');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function checkFile(filePath, description) {
  if (fs.existsSync(filePath)) {
    log(`✅ ${description}`, 'green');
    return true;
  } else {
    log(`❌ ${description} - MISSING: ${filePath}`, 'red');
    return false;
  }
}

function checkDirectory(dirPath, description) {
  if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
    log(`✅ ${description}`, 'green');
    return true;
  } else {
    log(`❌ ${description} - MISSING: ${dirPath}`, 'red');
    return false;
  }
}

console.log('\n');
log('═══════════════════════════════════════════════════════════════', 'blue');
log('   VERCEL DEPLOYMENT VALIDATOR - Car Rental Management System', 'blue');
log('═══════════════════════════════════════════════════════════════\n', 'blue');

let allChecks = true;

// Root Configuration Files
log('📋 ROOT CONFIGURATION FILES:', 'blue');
allChecks &= checkFile('./vercel.json', 'vercel.json configuration');
allChecks &= checkFile('./.vercelignore', '.vercelignore file');
allChecks &= checkFile('./.env.vercel', '.env.vercel template');
allChecks &= checkFile('./vercel-build.js', 'vercel-build.js script');
allChecks &= checkFile('./package.json', 'Root package.json');

// Documentation Files
log('\n📚 DOCUMENTATION:', 'blue');
allChecks &= checkFile('./VERCEL_DEPLOYMENT_GUIDE.md', 'Deployment guide');
allChecks &= checkFile('./VERCEL_QUICK_START.md', 'Quick start guide');
allChecks &= checkFile('./VERCEL_FILES_SUMMARY.md', 'Files summary');
allChecks &= checkFile('./PACKAGE_JSON_TEMPLATE.md', 'Package.json template');

// API Directory
log('\n🔧 SERVER CONFIGURATION:', 'blue');
allChecks &= checkDirectory('./api', 'API directory');
allChecks &= checkFile('./api/index.js', 'API main handler');
allChecks &= checkFile('./api/middleware.js', 'API middleware');

// Backend Structure
log('\n🗄️  BACKEND STRUCTURE:', 'blue');
allChecks &= checkDirectory('./backend', 'Backend directory');
allChecks &= checkFile('./backend/config.js', 'Database config');
allChecks &= checkFile('./backend/server.js', 'Backend server');
allChecks &= checkDirectory('./backend/routes', 'Routes directory');

// Frontend Structure
log('\n🎨 FRONTEND STRUCTURE:', 'blue');
allChecks &= checkDirectory('./frontend', 'Frontend directory');
allChecks &= checkFile('./frontend/package.json', 'Frontend package.json');
allChecks &= checkFile('./frontend/.env.example', 'Frontend .env example');
allChecks &= checkDirectory('./frontend/src', 'Frontend src directory');
allChecks &= checkDirectory('./frontend/public', 'Frontend public directory');
allChecks &= checkFile('./frontend/src/config/api.js', 'Frontend API config');

// Database
log('\n💾 DATABASE:', 'blue');
allChecks &= checkDirectory('./database', 'Database directory');
allChecks &= checkFile('./database/schema.sql', 'Database schema');

// Check .gitignore
log('\n🔒 SECURITY:', 'blue');
const gitignorePath = './.gitignore';
if (fs.existsSync(gitignorePath)) {
  const gitignore = fs.readFileSync(gitignorePath, 'utf-8');
  if (gitignore.includes('.env')) {
    log('✅ .env files ignored in git', 'green');
  } else {
    log('⚠️  .env files not in .gitignore - Add .env and .env.* to .gitignore', 'yellow');
  }
} else {
  log('⚠️  .gitignore file not found', 'yellow');
}

// Check package.json scripts
log('\n📝 PACKAGE.JSON SCRIPTS:', 'blue');
const packageJson = JSON.parse(fs.readFileSync('./package.json', 'utf-8'));
const requiredScripts = ['build', 'dev', 'vercel-build'];

requiredScripts.forEach(script => {
  if (packageJson.scripts && packageJson.scripts[script]) {
    log(`✅ Script '${script}' defined`, 'green');
  } else {
    log(`❌ Script '${script}' missing in package.json`, 'red');
    allChecks = false;
  }
});

// Check dependencies
log('\n📦 DEPENDENCIES:', 'blue');
const requiredDeps = ['express', 'cors', 'mysql2'];
const allDeps = { ...packageJson.dependencies, ...packageJson.devDependencies };

requiredDeps.forEach(dep => {
  if (allDeps[dep]) {
    log(`✅ Dependency '${dep}' installed`, 'green');
  } else {
    log(`⚠️  Dependency '${dep}' not found - Run: npm install ${dep}`, 'yellow');
  }
});

// Environment variables check
log('\n🔐 ENVIRONMENT VARIABLES CHECKLIST:', 'blue');
const envVars = [
  'REACT_APP_API_URL',
  'DATABASE_URL',
  'DB_HOST',
  'DB_PORT',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME',
  'JWT_SECRET',
  'NODE_ENV',
  'CORS_ORIGIN'
];

console.log('Add these to Vercel Dashboard (Settings → Environment Variables):');
envVars.forEach(env => {
  log(`  → ${env}`, 'yellow');
});

// Final Summary
log('\n═══════════════════════════════════════════════════════════════', 'blue');
if (allChecks) {
  log('   ✅ ALL CHECKS PASSED - Ready for Vercel Deployment!', 'green');
  log('═══════════════════════════════════════════════════════════════\n', 'blue');
  log('Next Steps:', 'blue');
  log('1. Commit all files: git add . && git commit -m "Add Vercel config"', 'green');
  log('2. Push to GitHub: git push origin main', 'green');
  log('3. Go to: https://vercel.com/new', 'green');
  log('4. Import CarRentalManagement repository', 'green');
  log('5. Add environment variables from list above', 'green');
  log('6. Click Deploy - Done! 🎉\n', 'green');
} else {
  log('   ⚠️  SOME CHECKS FAILED - Please fix above issues first', 'yellow');
  log('═══════════════════════════════════════════════════════════════\n', 'blue');
  log('Troubleshooting:', 'yellow');
  log('• Check file paths are correct', 'yellow');
  log('• Run: npm install (in root, frontend, and backend)', 'yellow');
  log('• Review VERCEL_DEPLOYMENT_GUIDE.md for detailed instructions\n', 'yellow');
}

// Display Vercel deployment command
log('Vercel CLI Commands:', 'blue');
log('  vercel deploy          → Deploy to preview', 'blue');
log('  vercel deploy --prod   → Deploy to production', 'blue');
log('  vercel logs [id]       → View deployment logs', 'blue');
log('  vercel status          → Check project status\n', 'blue');

process.exit(allChecks ? 0 : 1);
