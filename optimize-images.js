import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const GALLERY_DIR = path.resolve('src/assets/Gallery');
const CATEGORY_DIR = path.resolve('src/assets/Category');

async function optimizeDirectory(dirPath, maxWidth, outputQuality) {
  if (!fs.existsSync(dirPath)) {
    console.log(`Directory does not exist: ${dirPath}`);
    return;
  }

  const files = fs.readdirSync(dirPath);
  console.log(`Found ${files.length} files in directory: ${dirPath}`);

  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const ext = path.extname(file).toLowerCase();

    // Process only JPEGs and JPGs
    if (ext === '.jpeg' || ext === '.jpg') {
      // Determine output file name (change extension to .webp)
      // If filename has double extension like IMG_3719.JPG.jpeg, clean it up to IMG_3719.webp
      const baseName = file.replace(/\.jpg\.jpeg$|\.jpg$|\.jpeg$|\.jpg/i, '');
      const outputFileName = `${baseName}.webp`;
      const outputPath = path.join(dirPath, outputFileName);

      console.log(`Optimizing: ${file} -> ${outputFileName}`);

      try {
        const metadata = await sharp(filePath).metadata();
        console.log(`  Original dimensions: ${metadata.width}x${metadata.height}, Size: ${(fs.statSync(filePath).size / 1024 / 1024).toFixed(2)} MB`);

        // Perform resize (only downscale if original is wider than maxWidth)
        let resizeOptions = {};
        if (metadata.width && metadata.width > maxWidth) {
          resizeOptions = { width: maxWidth, withoutEnlargement: true };
        }

        // Process image: resize, convert to WebP, and write out
        await sharp(filePath)
          .resize(resizeOptions)
          .webp({ quality: outputQuality })
          .toFile(outputPath);

        const newSize = fs.statSync(outputPath).size;
        console.log(`  Optimized size: ${(newSize / 1024).toFixed(1)} KB (reduction of ${((1 - newSize / fs.statSync(filePath).size) * 100).toFixed(1)}%)`);

        // Delete the original heavy file
        fs.unlinkSync(filePath);
        console.log(`  Deleted original heavy file: ${file}`);
      } catch (err) {
        console.error(`  Error processing ${file}:`, err.message);
      }
    }
  }
}

async function run() {
  console.log('--- STARTING IMAGE OPTIMIZATION ---');
  
  // Optimize Gallery Images: resize to max-width 1200px, 82% quality WebP
  console.log('\nProcessing Gallery images...');
  await optimizeDirectory(GALLERY_DIR, 1200, 82);

  // Optimize Category Images: resize to max-width 1000px, 82% quality WebP
  console.log('\nProcessing Category images...');
  await optimizeDirectory(CATEGORY_DIR, 1000, 82);

  console.log('\n--- IMAGE OPTIMIZATION COMPLETE ---');
}

run().catch(err => {
  console.error('Fatal error during optimization run:', err);
});
