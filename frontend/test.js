const fs = require('fs');
const path = require('path');

console.log('🧪 Testing Restaurant Frontend...\n');

let passed = 0;
let failed = 0;

// Test 1: Check if src directory exists
console.log('Test 1: Checking if src directory exists');
if (fs.existsSync(path.join(__dirname, 'src'))) {
  console.log('✅ PASS: src directory found\n');
  passed++;
} else {
  console.error('❌ FAIL: src directory not found\n');
  failed++;
}

// Test 2: Check if App.js exists
console.log('Test 2: Checking if App.js exists');
if (fs.existsSync(path.join(__dirname, 'src', 'App.js'))) {
  console.log('✅ PASS: App.js found\n');
  passed++;
} else {
  console.error('❌ FAIL: App.js not found\n');
  failed++;
}

// Test 3: Check if index.js exists
console.log('Test 3: Checking if index.js exists');
if (fs.existsSync(path.join(__dirname, 'src', 'index.js'))) {
  console.log('✅ PASS: index.js found\n');
  passed++;
} else {
  console.error('❌ FAIL: index.js not found\n');
  failed++;
}

// Test 4: Check if components directory exists
console.log('Test 4: Checking if components directory exists');
if (fs.existsSync(path.join(__dirname, 'src', 'components'))) {
  console.log('✅ PASS: components directory found\n');
  passed++;
} else {
  console.error('❌ FAIL: components directory not found\n');
  failed++;
}

// Test 5: Check if pages directory exists
console.log('Test 5: Checking if pages directory exists');
if (fs.existsSync(path.join(__dirname, 'src', 'pages'))) {
  console.log('✅ PASS: pages directory found\n');
  passed++;
} else {
  console.error('❌ FAIL: pages directory not found\n');
  failed++;
}

// Test 6: Check if contexts directory exists
console.log('Test 6: Checking if contexts directory exists');
if (fs.existsSync(path.join(__dirname, 'src', 'contexts'))) {
  console.log('✅ PASS: contexts directory found\n');
  passed++;
} else {
  console.error('❌ FAIL: contexts directory not found\n');
  failed++;
}

// Test 7: Check if AuthContext exists
console.log('Test 7: Checking if AuthContext exists');
if (fs.existsSync(path.join(__dirname, 'src', 'contexts', 'AuthContext.js'))) {
  console.log('✅ PASS: AuthContext.js found\n');
  passed++;
} else {
  console.error('❌ FAIL: AuthContext.js not found\n');
  failed++;
}

// Test 8: Check if hooks directory exists
console.log('Test 8: Checking if hooks directory exists');
if (fs.existsSync(path.join(__dirname, 'src', 'hooks'))) {
  console.log('✅ PASS: hooks directory found\n');
  passed++;
} else {
  console.error('❌ FAIL: hooks directory not found\n');
  failed++;
}

// Test 9: Check if package.json exists
console.log('Test 9: Checking if package.json exists');
if (fs.existsSync(path.join(__dirname, 'package.json'))) {
  console.log('✅ PASS: package.json found\n');
  passed++;
} else {
  console.error('❌ FAIL: package.json not found\n');
  failed++;
}

// Test 10: Check if public directory exists
console.log('Test 10: Checking if public directory exists');
if (fs.existsSync(path.join(__dirname, 'public'))) {
  console.log('✅ PASS: public directory found\n');
  passed++;
} else {
  console.error('❌ FAIL: public directory not found\n');
  failed++;
}

// Test 11: Check if index.html exists
console.log('Test 11: Checking if index.html exists');
if (fs.existsSync(path.join(__dirname, 'public', 'index.html'))) {
  console.log('✅ PASS: index.html found\n');
  passed++;
} else {
  console.error('❌ FAIL: index.html not found\n');
  failed++;
}

// Test 12: Verify Home page exists
console.log('Test 12: Checking if Home page exists');
if (fs.existsSync(path.join(__dirname, 'src', 'pages', 'Home.jsx'))) {
  console.log('✅ PASS: Home.jsx found\n');
  passed++;
} else {
  console.error('❌ FAIL: Home.jsx not found\n');
  failed++;
}

// Summary
console.log('\n====================================');
console.log(`📊 Test Results: ${passed} passed, ${failed} failed`);
console.log('====================================\n');

process.exit(failed > 0 ? 1 : 0);
