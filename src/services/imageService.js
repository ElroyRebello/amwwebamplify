import { uploadData, getUrl, remove } from 'aws-amplify/storage';
import imageUrlCache from './imageUrlCache';

export class ImageService {
  // Supported formats
  static SUPPORTED_IMAGE_FORMATS = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
  static SUPPORTED_VIDEO_FORMATS = ['video/mp4', 'video/quicktime', 'video/x-msvideo', 'video/avi', 'video/webm'];
  static SUPPORTED_AUDIO_FORMATS = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/m4a', 'audio/x-m4a', 'audio/aac'];

  // File size limits
  static MAX_IMAGE_SIZE = 20 * 1024 * 1024; // 20MB
  static MAX_VIDEO_SIZE = 500 * 1024 * 1024; // 500MB
  static MAX_AUDIO_SIZE = 100 * 1024 * 1024; // 100MB
  static MAX_FILE_SIZE = 20 * 1024 * 1024; // Legacy - for backward compatibility

  /**
   * Validate media file (images, videos, audio)
   * @param {File} file - The media file to validate
   * @param {Object} options - Validation options {allowVideo: boolean, allowAudio: boolean}
   * @returns {Object} - {valid: boolean, error?: string, type?: string}
   */
  static validateMedia(file, options = { allowVideo: true, allowAudio: true }) {
    if (!file) {
      return { valid: false, error: 'No file selected' };
    }

    const fileType = file.type.toLowerCase();

    // Check if it's an image
    if (this.SUPPORTED_IMAGE_FORMATS.includes(fileType)) {
      if (file.size > this.MAX_IMAGE_SIZE) {
        return {
          valid: false,
          error: `Image too large. Maximum size is ${Math.round(this.MAX_IMAGE_SIZE / 1024 / 1024)}MB.`
        };
      }
      return { valid: true, type: 'image' };
    }

    // Check if it's a video
    if (this.SUPPORTED_VIDEO_FORMATS.includes(fileType)) {
      if (!options.allowVideo) {
        return { valid: false, error: 'Video files are not allowed for this upload.' };
      }
      if (file.size > this.MAX_VIDEO_SIZE) {
        return {
          valid: false,
          error: `Video too large. Maximum size is ${Math.round(this.MAX_VIDEO_SIZE / 1024 / 1024)}MB.`
        };
      }
      return { valid: true, type: 'video' };
    }

    // Check if it's audio
    if (this.SUPPORTED_AUDIO_FORMATS.includes(fileType)) {
      if (!options.allowAudio) {
        return { valid: false, error: 'Audio files are not allowed for this upload.' };
      }
      if (file.size > this.MAX_AUDIO_SIZE) {
        return {
          valid: false,
          error: `Audio too large. Maximum size is ${Math.round(this.MAX_AUDIO_SIZE / 1024 / 1024)}MB.`
        };
      }
      return { valid: true, type: 'audio' };
    }

    return {
      valid: false,
      error: 'Unsupported format. Please use JPEG, PNG, WebP, GIF, MP4, MOV, AVI, MP3, WAV, or M4A.'
    };
  }

  /**
   * Validate image file (legacy method for backward compatibility)
   * @param {File} file - The image file to validate
   * @returns {Object} - {valid: boolean, error?: string}
   */
  static validateImage(file) {
    const result = this.validateMedia(file, { allowVideo: false, allowAudio: false });
    return { valid: result.valid, error: result.error };
  }

  /**
   * Generate unique filename with timestamp
   * @param {string} originalName - Original filename
   * @param {string} prefix - Folder prefix (e.g., 'stories', 'moments')
   * @returns {string} - Unique filename with public/ prefix for Amplify Storage
   */
  static generateFileName(originalName, prefix = 'images') {
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 8);
    const extension = originalName.split('.').pop();
    // Amplify Storage requires public/ prefix for guest-accessible files
    return `public/${prefix}/${timestamp}-${randomString}.${extension}`;
  }

  /**
   * Upload media file to S3 (images, videos, audio)
   * Automatically uses multipart upload for files >5MB
   * @param {File} file - The media file to upload
   * @param {string} prefix - Folder prefix
   * @param {Function} onProgress - Progress callback (optional)
   * @param {boolean} returnUrl - Whether to return URL (for backward compatibility) or just key
   * @param {Object} validateOptions - Validation options {allowVideo: boolean, allowAudio: boolean}
   * @returns {Promise<Object>} - {success: boolean, url?: string, key?: string, error?: string, type?: string}
   */
  static async uploadMedia(file, prefix = 'moments', onProgress = null, returnUrl = false, validateOptions = { allowVideo: true, allowAudio: true }) {
    try {
      // Validate file
      const validation = this.validateMedia(file, validateOptions);
      if (!validation.valid) {
        return { success: false, error: validation.error };
      }

      // Generate unique filename
      const key = this.generateFileName(file.name, prefix);

      // Upload to S3 with public access level
      // AWS Amplify automatically uses multipart upload for files >5MB
      const result = await uploadData({
        path: key,
        data: file,
        options: {
          contentType: file.type,
          onProgress: onProgress ? ({ transferredBytes, totalBytes }) => {
            const progress = Math.round((transferredBytes / totalBytes) * 100);
            onProgress(progress);
          } : undefined,
        },
      });

      // Wait for upload to complete
      await result.result;

      const response = {
        success: true,
        key: key,
        type: validation.type,
      };

      // Only generate URL if specifically requested (for backward compatibility)
      if (returnUrl) {
        try {
          const urlResult = await getUrl({
            path: key,
          });
          response.url = urlResult.url.toString();

          // Cache the URL immediately
          imageUrlCache.cache.set(key, {
            url: response.url,
            expiresAt: Date.now() + (12 * 60 * 1000), // 12 minutes
            createdAt: Date.now()
          });
        } catch (urlError) {
          console.warn('Failed to generate URL after upload:', urlError);
          // Don't fail the upload if URL generation fails
        }
      }

      return response;
    } catch (error) {
      console.error('Error uploading media:', error);
      return {
        success: false,
        error: error.message || 'Failed to upload media',
      };
    }
  }

  /**
   * Upload image to S3 (legacy method for backward compatibility)
   * @param {File} file - The image file to upload
   * @param {string} prefix - Folder prefix
   * @param {Function} onProgress - Progress callback (optional)
   * @param {boolean} returnUrl - Whether to return URL or just key
   * @returns {Promise<Object>} - {success: boolean, url?: string, key?: string, error?: string}
   */
  static async uploadImage(file, prefix = 'stories', onProgress = null, returnUrl = false) {
    return this.uploadMedia(file, prefix, onProgress, returnUrl, { allowVideo: false, allowAudio: false });
  }

  /**
   * Delete image from S3
   * @param {string} key - The S3 key of the image
   * @returns {Promise<Object>} - {success: boolean, error?: string}
   */
  static async deleteImage(key) {
    try {
      await remove({ path: key });
      return { success: true };
    } catch (error) {
      console.error('Error deleting image:', error);
      return {
        success: false,
        error: error.message || 'Failed to delete image',
      };
    }
  }

  /**
   * Get image URL from S3 key using smart caching
   * @param {string} key - The S3 key
   * @returns {Promise<Object>} - {success: boolean, url?: string, error?: string}
   */
  static async getImageUrl(key) {
    try {
      const url = await imageUrlCache.getImageUrl(key);
      return {
        success: true,
        url: url,
      };
    } catch (error) {
      console.error('Error getting image URL:', error);
      return {
        success: false,
        error: error.message || 'Failed to get image URL',
      };
    }
  }

  /**
   * Get image URL from S3 key (legacy method without caching)
   * @param {string} key - The S3 key
   * @returns {Promise<Object>} - {success: boolean, url?: string, error?: string}
   */
  static async getImageUrlDirect(key) {
    try {
      const result = await getUrl({
        path: key,
      });
      return {
        success: true,
        url: result.url.toString(),
      };
    } catch (error) {
      console.error('Error getting image URL:', error);
      return {
        success: false,
        error: error.message || 'Failed to get image URL',
      };
    }
  }

  /**
   * Resize image on client side (optional optimization)
   * @param {File} file - The image file
   * @param {number} maxWidth - Maximum width
   * @param {number} maxHeight - Maximum height
   * @param {number} quality - JPEG quality (0.1 - 1.0)
   * @returns {Promise<File>} - Resized image file
   */
  static async resizeImage(file, maxWidth = 1200, maxHeight = 800, quality = 0.8) {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        // Calculate new dimensions
        let { width, height } = img;

        if (width > height) {
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = (width * maxHeight) / height;
            height = maxHeight;
          }
        }

        // Resize
        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to blob
        canvas.toBlob(
          (blob) => {
            const resizedFile = new File([blob], file.name, {
              type: file.type,
              lastModified: Date.now(),
            });
            resolve(resizedFile);
          },
          file.type,
          quality
        );
      };

      img.src = URL.createObjectURL(file);
    });
  }
}

export default ImageService;