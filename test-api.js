const http = require('http');

const BASE_URL = 'localhost';
const PORT = 5000;

// Helper function to make HTTP requests
const makeRequest = (path, method = 'GET', data = null) => {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: BASE_URL,
      port: PORT,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        try {
          const parsedData = JSON.parse(responseData);
          resolve({ statusCode: res.statusCode, data: parsedData });
        } catch (e) {
          resolve({ statusCode: res.statusCode, data: responseData });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
};

// Test all API endpoints
const testAPI = async () => {
  console.log('🧪 Testing E-commerce API Endpoints\n');
  console.log('=' .repeat(50));

  // Test 1: Health Check
  console.log('\n1️⃣ Testing Health Check (GET /api/health)');
  try {
    const health = await makeRequest('/api/health');
    console.log(`   Status: ${health.statusCode}`);
    console.log(`   Response: ${JSON.stringify(health.data, null, 2)}`);
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}`);
  }

  // Test 2: Get All Products
  console.log('\n2️⃣ Testing Get All Products (GET /api/products)');
  try {
    const products = await makeRequest('/api/products');
    console.log(`   Status: ${products.statusCode}`);
    console.log(`   Products found: ${products.data.data?.products?.length || 0}`);
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}`);
  }

  // Test 3: Register User
  console.log('\n3️⃣ Testing User Registration (POST /api/auth/register)');
  try {
    const register = await makeRequest('/api/auth/register', 'POST', {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    });
    console.log(`   Status: ${register.statusCode}`);
    console.log(`   Response: ${JSON.stringify(register.data, null, 2)}`);
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}`);
  }

  // Test 4: Login User
  console.log('\n4️⃣ Testing User Login (POST /api/auth/login)');
  try {
    const login = await makeRequest('/api/auth/login', 'POST', {
      email: 'admin@ecommerce.com',
      password: 'admin123'
    });
    console.log(`   Status: ${login.statusCode}`);
    console.log(`   Token received: ${login.data.data?.token ? '✅ Yes' : '❌ No'}`);
    if (login.data.data?.token) {
      console.log(`   Token: ${login.data.data.token.substring(0, 30)}...`);
    }
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}`);
  }

  console.log('\n' + '='.repeat(50));
  console.log('✅ API Testing Complete!\n');
};

// Run tests after a short delay to allow server to start
console.log('⏳ Waiting for server to be ready...');
setTimeout(() => {
  testAPI().catch(console.error);
}, 2000);
