const sharp = require('sharp');

async function compressImage(image, compressionLevel) {
  try {
    const compressedImage = await sharp(image)
      .resize(800)
      .jpeg({ quality: compressionLevel })
      .toBuffer();
    return compressedImage;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

module.exports = { compressImage };