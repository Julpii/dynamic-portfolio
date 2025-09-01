// Test script untuk memverifikasi koneksi CloudHost S3 - Node.js version
// This requires setting environment variables for Node.js (not Vite)
// Run with: node test-cloudhost-node.js

import { S3Client, ListBucketsCommand } from "@aws-sdk/client-s3";
import dotenv from 'dotenv';

// Load environment variables from .env file for Node.js
dotenv.config();

// Konfigurasi test untuk Node.js
const config = {
  region: process.env.VITE_AWS_REGION || process.env.AWS_REGION || 'SouthJkt-a',
  endpoint: 'https://is3.cloudhost.id',
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.VITE_AWS_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.VITE_AWS_SECRET_ACCESS_KEY || process.env.AWS_SECRET_ACCESS_KEY
  }
};

console.log('Testing CloudHost S3 configuration for Node.js...');
console.log('Region:', config.region);
console.log('Endpoint:', config.endpoint);
console.log('Access Key ID:', config.credentials.accessKeyId ? '✅ Provided' : '❌ Missing');
console.log('Secret Access Key:', config.credentials.secretAccessKey ? '✅ Provided' : '❌ Missing');

if (!config.credentials.accessKeyId || !config.credentials.secretAccessKey) {
  console.log('\n❌ Error: Access key atau secret key tidak ditemukan');
  console.log('Untuk Node.js testing, set environment variables:');
  console.log('AWS_ACCESS_KEY_ID=your_key_here');
  console.log('AWS_SECRET_ACCESS_KEY=your_secret_here');
  console.log('AWS_REGION=SouthJkt-a');
  console.log('\nAtau gunakan VITE_ prefix variables jika sudah ada di .env');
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
