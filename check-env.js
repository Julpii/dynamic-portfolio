// Simple script to check if environment variables are available in the browser context
console.log('Checking Vite environment variables...');

// Check if we're in a browser environment
if (typeof import.meta !== 'undefined' && import.meta.env) {
  console.log('Vite environment detected');
  
  const envVars = [
    'VITE_AWS_REGION',
    'VITE_AWS_ACCESS_KEY_ID',
    'VITE_AWS_SECRET_ACCESS_KEY', 
    'VITE_AWS_BUCKET_NAME'
  ];
  
  console.log('\nAWS S3 Environment Variables Status:');
  envVars.forEach(varName => {
    const value = import.meta.env[varName];
    console.log(`  ${varName}: ${value ? '✅ Set' : '❌ Missing'}`);
    if (value) {
      // Mask sensitive values
      if (varName.includes('SECRET') || varName.includes('KEY')) {
        console.log(`    Value: ${'*'.repeat(Math.min(value.length, 8))}...`);
      } else {
        console.log(`    Value: ${value}`);
      }
    }
  });
  
  // Check if all required variables are set
  const missingVars = envVars.filter(varName => !import.meta.env[varName]);
  if (missingVars.length > 0) {
    console.log('\n❌ Missing environment variables:', missingVars.join(', '));
    console.log('Please add these to your .env file and restart the development server.');
  } else {
    console.log('\n✅ All required environment variables are set!');
  }
} else {
  console.log('This script should be run in a browser environment with Vite.');
  console.log('Open your app in the browser and check the console there.');
}
