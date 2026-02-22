const jest = require('jest');
const sharp = require('sharp');
const utils = require('./utils');

describe('compressImage', () => {
  it('should compress an image', async () => {
    const image = 'test-image.jpg';
    const compressionLevel = 50;
    const compressedImage = await utils.compressImage(image, compressionLevel);
    expect(compressedImage).toBeInstanceOf(Buffer);
  });
});