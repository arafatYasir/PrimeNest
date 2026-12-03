export const activityMessageMap = {
    "profile_photo_updated": "Your profile photo has been updated.",
    "profile_info_updated": "Your profile information has been updated.",
    "listing_created": (listingName) => `Your new listing '${listingName}' has been created successfully.`,
    "listing_updated": (listingName) => `Your listing '${listingName}' has been updated.`,
    "listing_deleted": (listingName) => `Your listing '${listingName}' has been deleted.`,
    "you_sent_proposal": (listingName) => `You've sent a proposal for '${listingName}'`,
    "you_accepted_proposal": (listingName) => `You've accepted the proposal for '${listingName}'`,
    "you_rejected_proposal": (listingName) => `You've rejected the proposal for '${listingName}'`
};

export const notificationMessageMap = {
    "listing_approved": (listingName) => `Great news! Your listing '${listingName}' was approved.`,
    "listing_rejected": (listingName) => `Your listing '${listingName}' was not approved.`,
    "new_message": (senderName) => `You have a new message from ${senderName}.`,
    "proposal_received": (listingName) => `You've received a new proposal for your listing '${listingName}'.`,
    "your_proposal_accepted": (listingName) => `Your proposal for '${listingName}' has been accepted!`,
    "your_proposal_rejected": (listingName) => `Your proposal for '${listingName}' was rejected.`,
}

export const formatActivityMessage = (type, data = {}) => {
    const formatter = activityMessageMap[type];
    return formatter ? formatter(data) : "New activity on your account.";
};

export const formatNotificationMessage = (type, data = {}) => {
    const formatter = notificationMessageMap[type];
    return formatter ? formatter(data) : "New notification arrived."
}

export function extractPublicId(url) {
    try {
        const parts = url.split("/upload/");
        if (parts.length < 2) return null;
        // Remove the version prefix and the file extension
        const pathAfterUpload = parts[1].replace(/^v\d+\//, "");
        return pathAfterUpload.replace(/\.[^/.]+$/, "");
    } catch {
        return null;
    }
}

export function validateFile(file) {
    const allowedTypes = {
        image: ["image/png", "image/jpeg", "image/jpg", "image/gif", "image/webp"],
        video: ["video/mp4", "video/webm", "video/mov", "video/avi"],
        file: ["application/pdf", "application/zip", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]
    };

    const maxSize = {
        image: 10 * 1024 * 1024, // 10MB
        video: 50 * 1024 * 1024, // 50MB
        file: 10 * 1024 * 1024   // 10MB
    };

    // Determine file category based on MIME type
    let category = null;
    for (const [cat, types] of Object.entries(allowedTypes)) {
        if (types.includes(file.mimetype)) {
            category = cat;
            break;
        }
    }

    if (!category) {
        const error = new Error("Unsupported file type");
        error.statusCode = 400;
        throw error;
    }

    if (file.size > maxSize[category]) {
        const error = new Error(`File exceeds ${category === 'video' ? '50MB' : '10MB'} limit`);
        error.statusCode = 413;
        throw error;
    }

    return category;
}
