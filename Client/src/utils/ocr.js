// Photo se text nikalna - abhi placeholder, baad me Tesseract lagega
export async function ocrManyPhotos(photos) {
  console.log('OCR chal raha hai...', photos);
  return photos.map(() => 'Photo se nikla hua text...').join('\n');
}