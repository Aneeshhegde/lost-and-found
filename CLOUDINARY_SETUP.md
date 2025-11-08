# Cloudinary Setup Guide

This project has been migrated from Firebase Storage to Cloudinary for image uploads. Follow these steps to set up Cloudinary for your application.

## Prerequisites

- A Cloudinary account (free tier available at https://cloudinary.com)

## Step 1: Create a Cloudinary Account

1. Go to https://cloudinary.com/users/register/free
2. Sign up with your email or social account
3. Verify your email address
4. Complete the account setup

## Step 2: Get Your Cloudinary Credentials

1. Log in to your Cloudinary Dashboard (https://cloudinary.com/console)
2. Note your **Cloud Name** from the API Environment section
3. Create an **Upload Preset**:
   - Go to Settings → Upload
   - Scroll to "Upload presets"
   - Click "Add upload preset"
   - Set the name (e.g., `lost-found-preset`)
   - Set "Signing Mode" to **Unsigned** (for client-side uploads)
   - Save the preset

## Step 3: Configure Your Application

1. Open `public/js/cloudinary.js`
2. Replace the placeholder values:

```javascript
const CLOUDINARY_CLOUD_NAME = 'YOUR_CLOUD_NAME'; // Your cloud name from dashboard
const CLOUDINARY_UPLOAD_PRESET = 'YOUR_UPLOAD_PRESET'; // The preset you created
```

Example:
```javascript
const CLOUDINARY_CLOUD_NAME = 'dmy1234567';
const CLOUDINARY_UPLOAD_PRESET = 'lost-found-preset';
```

## Step 4: Test the Setup

1. Start your development server
2. Navigate to the "Report Item" page
3. Try uploading an image
4. Check your Cloudinary Media Library to verify the upload

## How It Works

### Image Upload Flow

1. User selects an image on the Report Item page
2. Image is compressed using canvas (max 1200x1200px)
3. Image is uploaded to Cloudinary with folder structure:
   - Item photos: `items/{itemId}/{filename}`
   - User profile photos: `users/{userId}/{filename}`
4. Cloudinary returns a secure URL which is stored in Firestore

### Image Compression

Images are automatically compressed before upload:
- Maximum dimensions: 1200x1200px
- Quality: 80% JPEG
- This reduces storage costs and improves load times

## Cloudinary Features

### Free Tier Limits
- 25 GB storage
- 25 GB monthly transformations
- Unlimited uploads

### Folder Organization
Your images are organized in Cloudinary:
- `items/` - All item photos
- `users/` - All user profile photos

Access them in your Cloudinary dashboard under Media Library.

## Image Transformations (Optional)

You can add transformations to image URLs for optimization:

```javascript
// Example: Resize and optimize
const optimizedUrl = url.replace('/upload/', '/upload/w_400,h_400,c_fill/');

// Example: Add quality optimization
const optimizedUrl = url.replace('/upload/', '/upload/q_auto/');
```

## Security Considerations

### Unsigned Uploads
- Currently using unsigned uploads (no API key required on client)
- Suitable for public image uploads
- For production, consider adding server-side validation

### Image Deletion
- Image deletion requires API key authentication
- Currently, deletion is handled server-side only
- Implement a backend endpoint if you need client-side deletion

## Troubleshooting

### Upload Fails with 401 Error
- Check that `CLOUDINARY_UPLOAD_PRESET` is correct
- Verify the preset exists in your Cloudinary account
- Ensure the preset is set to "Unsigned"

### Upload Fails with 400 Error
- Check that `CLOUDINARY_CLOUD_NAME` is correct
- Verify the cloud name matches your Cloudinary dashboard

### Images Not Appearing
- Check the browser console for errors
- Verify the returned URL is accessible
- Check Cloudinary Media Library to confirm upload

### CORS Issues
- Cloudinary handles CORS automatically
- If you still see CORS errors, check browser console for details

## Migration from Firebase Storage

### What Changed
1. Removed Firebase Storage SDK imports
2. Created new `cloudinary.js` module for uploads
3. Updated `api.js` to use Cloudinary instead of Firebase Storage
4. Removed Firebase Storage rules and configuration

### Backward Compatibility
- Old Firebase Storage URLs will still work if images remain in Firebase
- New uploads will use Cloudinary URLs
- You can migrate old images gradually

### Database Updates
- No changes needed to Firestore
- Photo URLs are stored the same way
- Just update the URLs when migrating old images

## Advanced Configuration

### Custom Upload Parameters

Edit `cloudinary.js` to add more upload options:

```javascript
formData.append('tags', 'lost-found,item');
formData.append('context', `itemId=${itemId}`);
```

### Responsive Images

Use Cloudinary's responsive image features:

```javascript
// Generate responsive URL
const responsiveUrl = url.replace('/upload/', '/upload/w_auto,c_scale/');
```

## Support

- Cloudinary Documentation: https://cloudinary.com/documentation
- Cloudinary API Reference: https://cloudinary.com/documentation/image_upload_api_reference
- Community Forum: https://support.cloudinary.com

## Next Steps

1. Configure your Cloudinary credentials in `public/js/cloudinary.js`
2. Test image uploads on the Report Item page
3. Monitor your Cloudinary dashboard for usage
4. (Optional) Set up automated image optimization and transformations
