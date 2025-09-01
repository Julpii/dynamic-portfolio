// Test script to check if environment variables are set
console.log('Checking environment variables...\n');

// Check AWS S3 variables
const awsVars = [
  'VITE_AWS_REGION',
  'VITE_AWS_ACCESS_KEY_ID', 
  'VITE_AWS_SECRET_ACCESS_KEY',
  'VITE_AWS_BUCKET_NAME'
];

console.log('AWS S3 Environment Variables:');
awsVars.forEach(varName => {
  const value = process.env[varName];
  console.log(`  ${varName}: ${value ? '✅ Set' : '❌ Missing'}`);
  if (value) {
    console.log(`    Value: ${varName.includes('SECRET') ? '*****' : value}`);
  }
});

console.log('\nFirebase Environment Variables:');
const firebaseVars = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
  'VITE_FIREBASE_MEASUREMENT_ID'
];

firebaseVars.forEach(varName => {
  const value = process.env[varName];
  console.log(`  ${varName}: ${value ? '✅ Set' : '❌ Missing'}`);
});

console.log('\nNote: This script only checks process.env variables.');
console.log('For Vite environment variables (import.meta.env), they are only available in the browser.');
console.log('\nTo set these variables:');
console.log('1. Copy .env.example to .env');
console.log('2. Fill in your actual values from Firebase Console and AWS/CloudHost');
console.log('3. Restart your development server');
