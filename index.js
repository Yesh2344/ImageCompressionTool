const express = require('express');
const sharp = require('sharp');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(morgan('dev'));
app.use(express.static('public'));

app.post('/compress', async (req, res) => {
  try {
    const { image, compressionLevel } = req.body;
    const compressedImage = await sharp(image)
      .resize(800)
      .jpeg({ quality: compressionLevel })
      .toBuffer();
    res.set("Content-Disposition", `attachment; filename="compressed-image.jpg"`);
    res.set("Content-Type", "image/jpeg");
    res.set("Content-Length", compressedImage.length);
    res.send(compressedImage);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error compressing image');
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});