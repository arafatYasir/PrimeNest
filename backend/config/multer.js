import multer from "multer";
import { maxFileSizes } from "../lib/helpers.js";

const storage = multer.memoryStorage();

// Allowed MIME types for messaging (images, videos, documents)
const allowedMimeTypes = [
    // Images
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/gif",
    "image/webp",
    // Videos
    "video/mp4",
    "video/webm",
    "video/quicktime",
    "video/x-msvideo",
    // Files
    "application/pdf",
    "application/zip",
    "application/x-zip-compressed",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];

const fileFilter = (req, file, cb) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
        const error = new Error("Unsupported file type");
        error.statusCode = 400;
        return cb(error, false);
    }
    cb(null, true);
};

const limits = {
    fileSize: maxFileSizes.video
};

const upload = multer({
    storage,
    fileFilter,
    limits
});

export default upload;