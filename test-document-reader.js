// Simple test to verify the document reader tool works
const { readDocument } = require('./lib/ai/tools/read-document');

async function testDocumentReader() {
  console.log('Testing document reader tool...');
  
  // Test 1: Read an existing file
  try {
    const result = await readDocument.execute({
      filePath: 'package.json'
    });
    
    if (result.success) {
      console.log('✅ Successfully read package.json');
      console.log(`File size: ${result.size} bytes`);
      console.log(`Encoding: ${result.encoding}`);
      console.log(`First 100 characters: ${result.content.substring(0, 100)}...`);
    } else {
      console.log('❌ Failed to read package.json:', result.error);
    }
  } catch (error) {
    console.log('❌ Error testing package.json:', error.message);
  }
  
  // Test 2: Try to read a non-existent file
  try {
    const result = await readDocument.execute({
      filePath: 'non-existent-file.txt'
    });
    
    if (!result.success) {
      console.log('✅ Correctly handled non-existent file');
      console.log(`Error message: ${result.error}`);
    } else {
      console.log('❌ Should have failed for non-existent file');
    }
  } catch (error) {
    console.log('❌ Error testing non-existent file:', error.message);
  }
  
  // Test 3: Try directory traversal (security test)
  try {
    const result = await readDocument.execute({
      filePath: '../../../etc/passwd'
    });
    
    if (!result.success && result.error.includes('Access denied')) {
      console.log('✅ Security check passed - directory traversal blocked');
    } else {
      console.log('❌ Security issue - directory traversal not blocked');
    }
  } catch (error) {
    console.log('❌ Error testing security:', error.message);
  }
}

testDocumentReader();
