// Test script untuk memverifikasi koneksi CloudHost S3 - Browser version
// Run this code in your browser console to test environment variables

console.log('CloudHost S3 Connection Test - Browser Version');
console.log('=============================================');

// Check if we're in a browser environment with Vite
if (typeof import.meta !== 'undefined' && import.meta.env) {
  console.log('✅ Browser environment with Vite detected');
  
  const envVars = [
    'VITE_AWS_REGION',
    'VITE_AWS_ACCESS_KEY_ID',
    'VITE_AWS_SECRET_ACCESS_KEY',
    'VITE_AWS_BUCKET_NAME'
  ];
  
  console.log('\nEnvironment Variables Status:');
  let allVarsSet = true;
  
  envVars.forEach(varName => {
    const value = import.meta.env[varName];
    const isSet = !!value;
    console.log(`  ${varName}: ${isSet ? '✅ Set' : '❌ Missing'}`);
    
    if (isSet) {
      // Mask sensitive values
      if (varName.includes('SECRET') || varName.includes('KEY')) {
        console.log(`    Value: ${'*'.repeat(Math.min(value.length, 8))}...`);
      } else {
        console.log(`    Value: ${value}`);
      }
    } else {
      allVarsSet = false;
    }
  });
  
  if (allVarsSet) {
    console.log('\n✅ All environment variables are set!');
    console.log('You can now test the S3 connection by:');
    console.log('1. Opening test-upload.html in your browser');
    console.log('2. Selecting a file and clicking "Upload File"');
  } else {
    console.log('\n❌ Missing environment variables!');
    console.log('Please add the missing variables to your .env file:');
    console.log('VITE_AWS_REGION=SouthJkt-a');
    console.log('VITE_AWS_ACCESS_KEY_ID=your_access_key_here');
    console.log('VITE_AWS_SECRET_ACCESS_KEY=your_secret_key_here');
    console.log('VITE_AWS_BUCKET_NAME=your_bucket_name_here');
    console.log('\nThen restart your development server with: npm run dev');
  }
  
} else {
  console.log('❌ This script requires a browser environment with Vite');
  console.log('Open your app in the browser and check the console there');
}

console.log('\nQuick test: Paste this in browser console:');
console.log(`
  // Quick environment check
  const checkVars = ['VITE_AWS_REGION', 'VITE_AWS_ACCESS_KEY_ID', 'VITE_AWS_SECRET_ACCESS_KEY', 'VITE_AWS_BUCKET_NAME'];
  checkVars.forEach(v => console.log(\`\${v}: \${import.meta.env[v] ? '✅' : '❌'}\`));
`);
