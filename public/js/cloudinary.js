// Cloudinary configuration and upload functions
// Replace these with your actual Cloudinary credentials
const CLOUDINARY_CLOUD_NAME = '464272829389846'; // Your cloud name
const CLOUDINARY_UPLOAD_PRESET = 'mMa5F92On6JGSENhCtG4A3a8Z5Q'; // Your upload preset

/**
 * Upload image to Cloudinary
 * @param {File} file - Image file to upload
 * @param {string} folder - Cloudinary folder path (e.g., 'items/itemId' or 'users/userId')
 * @returns {Promise<string>} - URL of uploaded image
 */
export async function uploadToCloudinary(file, folder = '') {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
  if (folder) {
    formData.append('folder', folder);
  }

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const data = await response.json();
    return data.secure_url;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
}

/**
 * Delete image from Cloudinary
 * @param {string} publicId - Public ID of the image to delete
 * @returns {Promise<void>}
 */
export async function deleteFromCloudinary(publicId) {
  // Note: Deletion requires server-side authentication with API key
  // This is a placeholder - implement on your backend for security
  console.warn('Image deletion should be handled server-side for security');
  // You would need to call a backend endpoint that handles this
}

/**
 * Get Cloudinary configuration
 * @returns {Object} - Configuration object
 */
export function getCloudinaryConfig() {
  return {
    cloudName: CLOUDINARY_CLOUD_NAME,
    uploadPreset: CLOUDINARY_UPLOAD_PRESET,
  };
}
