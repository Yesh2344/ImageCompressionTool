const form = document.getElementById('image-form');
const imageInput = document.getElementById('image-input');
const compressionLevelInput = document.getElementById('compression-level');
const compressButton = document.getElementById('compress-button');
const compressedImageContainer = document.getElementById('compressed-image-container');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const image = imageInput.files[0];
  const compressionLevel = compressionLevelInput.value;
  try {
    const response = await fetch('/compress', {
      method: 'POST',
      body: JSON.stringify({ image, compressionLevel }),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (response.ok) {
      const compressedImage = await response.arrayBuffer();
      const blob = new Blob([compressedImage], { type: 'image/jpeg' });
      const url = URL.createObjectURL(blob);
      const compressedImageElement = document.createElement('img');
      compressedImageElement.src = url;
      compressedImageContainer.innerHTML = '';
      compressedImageContainer.appendChild(compressedImageElement);
    } else {
      console.error('Error compressing image');
    }
  } catch (error) {
    console.error(error);
  }
});