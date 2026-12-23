import { Message } from "../models/message.model.js";
import Conversation from "../models/conversation.model.js";
import { uploadToCloudinary } from "../services/cloudinary.service.js";
import { getFileTypeCategory, maxFileSizes } from "../lib/helpers.js";

export async function createMessage(req, res, next) {
    try {
        const userId = req.user._id;
        const { id: conversationId } = req.params;
        const text = typeof req.body.text === "string" ? req.body.text : "";

        // Validate if text or file is present
        if (!text.trim() && !req.file) {
            const error = new Error("The message is empty!");
            error.statusCode = 400;

            throw error;
        }

        // Validate conversation exists and user is a participant
        const conversation = await Conversation.findOne({
            _id: conversationId,
            participants: { $in: [userId] }
        });

        if (!conversation) {
            const error = new Error("Conversation not found or access denied");
            error.statusCode = 404;
            throw error;
        }

        let messageData = {
            conversationId,
            senderId: userId,
            text: text || null
        };

        // Handle file upload if present
        if (req.file) {
            const fileCategory = getFileTypeCategory(req.file);

            if (req.file.size > maxFileSizes[fileCategory]) {
                const error = new Error(`File exceeds ${fileCategory === "video" ? "50 MB" : "10 MB"} limit`);
                error.statusCode = 413;
                throw error;
            }

            // Generate unique filename using timestamp and random bytes
            const timestamp = Date.now();
            const randomBytes = Math.random().toString(36).substring(2, 10);
            const uniqueId = `${timestamp}_${randomBytes}`;
            const dotIndex = req.file.originalname.lastIndexOf(".");
            const rawExt = dotIndex > 0 ? req.file.originalname.slice(dotIndex + 1) : "";
            const safeExt = rawExt.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
            const publicId = `PrimeNest/messages/${conversationId}/${uniqueId}.${safeExt}`;

            // Upload to Cloudinary
            const cloudinaryResult = await uploadToCloudinary(req.file.buffer, publicId, fileCategory);

            messageData = {
                ...messageData,
                mediaContent: cloudinaryResult.url,
                mediaType: fileCategory,
                fileName: req.file.originalname,
                fileSize: req.file.size
            };
        }

        // Create message
        const message = await Message.create(messageData);

        // Populate sender info for response
        const populatedMessage = await Message.findById(message._id)
            .populate("senderId", "fullName profilePic");

        // Update conversation's last message and unread count
        const otherParticipant = conversation.participants.find(
            (p) => p.toString() !== userId.toString()
        );

        await Conversation.findByIdAndUpdate(conversationId, {
            $set: {
                lastMessage: {
                    text: message.text || message.fileName,
                    senderId: userId,
                    createdAt: message.createdAt
                }
            },
            $inc: { [`unreadCounts.${otherParticipant}`]: 1 }
        });

        return res.status(200).json({
            success: true,
            data: populatedMessage
        });

    } catch (e) {
        next(e);
    }
}

export async function getMessages(req, res, next) {
    try {
        const userId = req.user._id;
        const { id: conversationId } = req.params;

        // Validate page and limit parameters
        let page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 30;

        // Validate constraints
        page = Math.abs(page);
        limit = Math.abs(limit);
        
        if (limit > 100) limit = 100;

        const skip = (page - 1) * limit;

        // Validate conversation exists and user is a participant
        const conversation = await Conversation.findOne({
            _id: conversationId,
            participants: { $in: [userId] }
        });

        if (!conversation) {
            const error = new Error("Conversation not found or access denied");
            error.statusCode = 404;
            throw error;
        }

        // Fetch messages in chronological order (oldest first)
        const messages = await Message.find({ conversationId })
            .populate("senderId", "fullName profilePic")
            .sort({ createdAt: 1 })
            .skip(skip)
            .limit(limit + 1);
        
        const hasNextPage = messages.length > limit;
        const data = hasNextPage ? messages.slice(0, limit) : messages;

        // Reset unread count for this conversation for the current user
        await Conversation.findByIdAndUpdate(conversationId, {
            $set: { [`unreadCounts.${userId}`]: 0 }
        });

        return res.status(200).json({
            success: true,
            data: data,
            pagination: {
                hasNextPage
            }
        });

    } catch (error) {
        next(error);
    }
}