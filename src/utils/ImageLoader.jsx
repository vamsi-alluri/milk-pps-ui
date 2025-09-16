// src/utils/imageLoader.js

import imageNotFound from '../res/icons/image-not-found.png';

const productImageImports = import.meta.glob('../res/products/*.{png,jpg,jpeg,svg}', { eager: true });
const iconImageImports = import.meta.glob('../res/icons/*.{png,jpg,jpeg,svg}', { eager: true });

function toFilenameMap(globResult) {
  const map = {};
  for (const path in globResult) {
    const fileName = path.split('/').pop(); // e.g., 'image.png'
    map[fileName] = globResult[path].default;
  }
  return map;
}

const productImages = toFilenameMap(productImageImports);
const iconImages = toFilenameMap(iconImageImports);

/**
 * Safe accessors with fallback
 */
export function getProductImage(filename) {
  return productImages[filename] || imageNotFound;
}

export function getIconImage(filename) {
  return iconImages[filename] || imageNotFound;
}
