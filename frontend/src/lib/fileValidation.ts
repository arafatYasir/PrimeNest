export type AttachmentCategory = "image" | "video" | "file";

export const ACCEPTED_MIME_TYPES: string[] = [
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
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];

export const MAX_FILE_SIZES: Record<AttachmentCategory, number> = {
    image: 10 * 1024 * 1024, // 10 MB
    video: 50 * 1024 * 1024, // 50 MB
    file: 10 * 1024 * 1024 // 10 MB
};

const MIME_TO_CATEGORY: Record<AttachmentCategory, string[]> = {
    image: [
        "image/png",
        "image/jpeg",
        "image/jpg",
        "image/gif",
        "image/webp"
    ],
    video: [
        "video/mp4",
        "video/webm",
        "video/quicktime",
        "video/x-msvideo"
    ],
    file: [
        "application/pdf",
        "application/zip",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ]
};

// MIME → category; null when the MIME type is not on the whitelist.
export function getAttachmentCategory(file: File): AttachmentCategory | null {
    const type = file.type;
    if (MIME_TO_CATEGORY.image.includes(type)) {
        return "image";
    }
    if (MIME_TO_CATEGORY.video.includes(type)) {
        return "video";
    }
    if (MIME_TO_CATEGORY.file.includes(type)) {
        return "file";
    }
    return null;
}

export type AttachmentValidation =
    | { ok: true; category: AttachmentCategory }
    | {
        ok: false;
        error:
            | "Unsupported file type"
            | "File exceeds the 10 MB limit"
            | "File exceeds the 50 MB limit"
            | "Empty file. Please choose a different file.";
    };

export function validateAttachment(file: File): AttachmentValidation {
    if (file.size === 0) {
        return { ok: false, error: "Empty file. Please choose a different file." };
    }

    const category = getAttachmentCategory(file);
    if (category === null) {
        return { ok: false, error: "Unsupported file type" };
    }

    if (file.size > MAX_FILE_SIZES[category]) {
        const error = category === "video"
            ? "File exceeds the 50 MB limit"
            : "File exceeds the 10 MB limit";
        return { ok: false, error };
    }

    return { ok: true, category };
}