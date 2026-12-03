import cloudinary from "../config/cloudinary.js";

export async function uploadToCloudinary(buffer, publicId, resourceType) {
    try {
        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    public_id: publicId,
                    resource_type: resourceType,
                    folder: "PrimeNest/messages"
                },
                (error, result) => {
                    if (error) return reject(error);
                    resolve(result);
                }
            );
            stream.end(buffer);
        });

        return {
            url: result.secure_url,
        };
    } catch (error) {
        const cloudinaryError = new Error(`Cloudinary upload failed: ${error.message}`);
        cloudinaryError.statusCode = 502;
        throw cloudinaryError;
    }
}