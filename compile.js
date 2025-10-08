const bytenode = require('bytenode');
const fs = require('fs');
const path = require('path');

// Files to compile (adjust paths to match your project structure)
const filesToCompile = [
  'main.js',
  'blocker-app-detection.js',
  'preload.js',
  'windows-key.js'
];

// Compile each file
async function compileFiles() {
  for (const file of filesToCompile) {
    const inputPath = path.join(__dirname, file);
    const outputPath = path.join(__dirname, file.replace('.js', '.jsc'));
    
    console.log(`Compiling ${inputPath} to ${outputPath}`);
    await bytenode.compileFile(inputPath, outputPath);
    
    // Optional: Create a loader file that replaces the original JS file
    const loaderContent = `
      require('bytenode');
      module.exports = require('./${path.basename(outputPath)}');
    `;
    
    fs.writeFileSync(
      path.join(__dirname, `${file}.loader.js`), 
      loaderContent
    );
  }
  console.log('Compilation complete');
}

compileFiles().catch(console.error);