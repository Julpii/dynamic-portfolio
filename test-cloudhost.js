// Test script untuk memverifikasi koneksi CloudHost S3
import { S3Client, ListBucketsCommand } from "@aws-sdk/client-s3";

// Konfigurasi test
const config = {
  region: process.env.VITE_AWS_REGION || 'SouthJkt-a',
  endpoint: 'https://is3.cloudhost.id',
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.VITE_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.VITE_AWS_SECRET_ACCESS_KEY
  }
};

console.log('Testing CloudHost S3 configuration...');
console.log('Region:', config.region);
console.log('Endpoint:', config.endpoint);
console.log('Access Key ID:', config.credentials.accessKeyId ? '✅ Provided' : '❌ Missing');
console.log('Secret Access Key:', config.credentials.secretAccessKey ? '✅ Provided' : '❌ Missing');

if (!config.credentials.accessKeyId || !config.credentials.secretAccessKey) {
  console.log('\n❌ Error: Access key atau secret key tidak ditemukan');
  console.log('Pastikan environment variables VITE_AWS_ACCESS_KEY_ID dan VITE_AWS_SECRET_ACCESS_KEY sudah di-set');
  process.exit(1);
}

// Test koneksi
async function testConnection() {
  try {
    const s3 = new S3Client(config);
    const command = new ListBucketsCommand({});
    const response = await s3.send(command);
    
    console.log('\n✅ Koneksi CloudHost berhasil!');
    console.log('Buckets yang tersedia:');
    response.Buckets.forEach(bucket => {
      console.log(`  - ${bucket.Name} (created: ${bucket.CreationDate})`);
    });
    
  } catch (error) {
    console.log('\n❌ Error koneksi CloudHost:');
    console.log('Error name:', error.name);
    console.log('Error message:', error.message);
    
    if (error.$metadata) {
      console.log('HTTP Status:', error.$metadata.httpStatusCode);
    }
    
    // Tips troubleshooting
    console.log('\nTips troubleshooting:');
    console.log('1. Pastikan access key dan secret key benar');
    console.log('2. Pastikan bucket sudah dibuat di panel CloudHost');
    console.log('3. Periksa region dan endpoint sesuai dokumentasi CloudHost');
    console.log('4. Cek apakah ada firewall atau network restrictions');
  }
}

testConnection();
