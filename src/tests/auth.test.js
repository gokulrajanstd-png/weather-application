import fs from 'fs';
import path from 'path';

console.log('🧪 Starting Authentication Tests...\n');

const tests = {
    passed: 0,
    failed: 0,
    results: []
};

function test(name, condition) {
    if (condition) {
        tests.passed++;
        tests.results.push(`✅ ${name}`);
    } else {
        tests.failed++;
        tests.results.push(`❌ ${name}`);
    }
}

async function runTests() {
    const rootDir = process.cwd();

    // Test 1: Check Firebase config exists
    try {
        const configPath = path.join(rootDir, 'firebase.ts');
        const configExists = fs.existsSync(configPath);
        test('Firebase config file exists', configExists);
    } catch (e) {
        test('Firebase config file exists', false);
    }

    // Test 2: Check AuthContext exists
    try {
        const contextPath = path.join(rootDir, 'src', 'context', 'AuthContext.tsx');
        test('AuthContext file exists', fs.existsSync(contextPath));
    } catch (e) {
        test('AuthContext file exists', false);
    }

    // Test 3: Check SignIn page exists
    try {
        const signInPath = path.join(rootDir, 'src', 'pages', 'SignIn.tsx');
        test('SignIn page exists', fs.existsSync(signInPath));
    } catch (e) {
        test('SignIn page exists', false);
    }

    // Test 4: Check SignUp page exists
    try {
        const signUpPath = path.join(rootDir, 'src', 'pages', 'SignUp.tsx');
        test('SignUp page exists', fs.existsSync(signUpPath));
    } catch (e) {
        test('SignUp page exists', false);
    }

    // Test 5: Check ProtectedRoute exists
    try {
        const protectedPath = path.join(rootDir, 'src', 'components', 'ProtectedRoute.tsx');
        test('ProtectedRoute component exists', fs.existsSync(protectedPath));
    } catch (e) {
        test('ProtectedRoute component exists', false);
    }

    // Test 6: Check environment variables
    try {
        const envPath = path.join(rootDir, '.env.local');
        test('Environment file exists', fs.existsSync(envPath));
    } catch (e) {
        test('Environment file exists', false);
    }

    // Print results
    console.log('\n📊 TEST RESULTS:');
    console.log('================');
    tests.results.forEach(r => console.log(r));
    console.log('================');
    console.log(`Total: ${tests.passed + tests.failed} | Passed: ${tests.passed} | Failed: ${tests.failed}`);

    if (tests.failed > 0) {
        console.log('\n⚠️  Some tests failed. Please fix issues before proceeding.');
        process.exit(1);
    } else {
        console.log('\n🎉 All tests passed! Authentication setup is complete.');
    }
}

runTests().catch(console.error);
