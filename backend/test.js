const fs = require('fs');
const path = require('path');

console.log('🧪 Testing Restaurant Backend...\n');

let passed = 0;
let failed = 0;

// Test 1: Check if server.js exists
console.log('Test 1: Checking if server.js exists');
if (fs.existsSync(path.join(__dirname, 'server.js'))) {
  console.log('✅ PASS: server.js found\n');
  passed++;
} else {
  console.error('❌ FAIL: server.js not found\n');
  failed++;
}

// Test 2: Check if package.json exists
console.log('Test 2: Checking if package.json exists');
if (fs.existsSync(path.join(__dirname, 'package.json'))) {
  console.log('✅ PASS: package.json found\n');
  passed++;
} else {
  console.error('❌ FAIL: package.json not found\n');
  failed++;
}

// Test 3: Check if middleware directory exists
console.log('Test 3: Checking if middleware directory exists');
if (fs.existsSync(path.join(__dirname, 'middleware'))) {
  console.log('✅ PASS: middleware directory found\n');
  passed++;
} else {
  console.error('❌ FAIL: middleware directory not found\n');
  failed++;
}

// Test 4: Check if auth.js middleware exists
console.log('Test 4: Checking if auth.js middleware exists');
if (fs.existsSync(path.join(__dirname, 'middleware', 'auth.js'))) {
  console.log('✅ PASS: auth.js middleware found\n');
  passed++;
} else {
  console.error('❌ FAIL: auth.js middleware not found\n');
  failed++;
}

// Test 5: Check if routes directory exists
console.log('Test 5: Checking if routes directory exists');
if (fs.existsSync(path.join(__dirname, 'routes'))) {
  console.log('✅ PASS: routes directory found\n');
  passed++;
} else {
  console.error('❌ FAIL: routes directory not found\n');
  failed++;
}

// Test 6: Check if auth routes exist
console.log('Test 6: Checking if auth routes exist');
if (fs.existsSync(path.join(__dirname, 'routes', 'auth.js'))) {
  console.log('✅ PASS: auth routes found\n');
  passed++;
} else {
  console.error('❌ FAIL: auth routes not found\n');
  failed++;
}

// Test 7: Check if models directory exists
console.log('Test 7: Checking if models directory exists');
if (fs.existsSync(path.join(__dirname, 'models'))) {
  console.log('✅ PASS: models directory found\n');
  passed++;
} else {
  console.error('❌ FAIL: models directory not found\n');
  failed++;
}

// Test 8: Check if User model exists
console.log('Test 8: Checking if User model exists');
if (fs.existsSync(path.join(__dirname, 'models', 'User.js'))) {
  console.log('✅ PASS: User model found\n');
  passed++;
} else {
  console.error('❌ FAIL: User model not found\n');
  failed++;
}

// Test 9: Check if services directory exists
console.log('Test 9: Checking if services directory exists');
if (fs.existsSync(path.join(__dirname, 'services'))) {
  console.log('✅ PASS: services directory found\n');
  passed++;
} else {
  console.error('❌ FAIL: services directory not found\n');
  failed++;
}

// Test 10: Check if googleAuth service exists
console.log('Test 10: Checking if googleAuth service exists');
if (fs.existsSync(path.join(__dirname, 'services', 'googleAuth.js'))) {
  console.log('✅ PASS: googleAuth service found\n');
  passed++;
} else {
  console.error('❌ FAIL: googleAuth service not found\n');
  failed++;
}

// Summary
console.log('\n====================================');
console.log(`📊 Test Results: ${passed} passed, ${failed} failed`);
console.log('====================================\n');

process.exit(failed > 0 ? 1 : 0);
