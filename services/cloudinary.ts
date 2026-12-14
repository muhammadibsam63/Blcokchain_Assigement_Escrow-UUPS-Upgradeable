import {v2 as cloudinary} from 'cloudinary';
export const cloudinaryConfigured=Boolean(process.env.CLOUDINARY_CLOUD_NAME&&process.env.CLOUDINARY_API_KEY&&process.env.CLOUDINARY_API_SECRET);
if(cloudinaryConfigured) cloudinary.config({cloud_name:process.env.CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET});
/** Upload an image data-URI/URL to Cloudinary. Returns null (logged) when keys are absent so admin CRUD still works with image URLs. */
export async function uploadImage(source:string):Promise<string|null>{
 if(!cloudinaryConfigured){console.log('[luxora cloudinary] not configured — skipping upload');return null;}
 const res=await cloudinary.uploader.upload(source,{folder:'luxora/products'}); return res.secure_url;
}
