import Conversation from "../models/conversation.model.js"

export async function findOrCreateConversation(req, res, next) {
    try {
        const buyerId = req.user._id;
        const { sellerId } = req.body;

        // Basic data validations
        if (!sellerId || !sellerId.trim()) {
            const error = new Error("Seller's user id is missing");
            error.statusCode = 400;

            throw error;
        }

        const buyerIdStr = buyerId.toString();
        const sellerIdStr = sellerId.toString();

        if (buyerIdStr === sellerIdStr) {
            const error = new Error("Buyer and seller cannot be the same");
            error.statusCode = 400;
            throw error;
        }

        const sortedParticipants = [buyerIdStr, sellerIdStr].sort();
        const participantHash = sortedParticipants.join('_');

        // Atomic Find or Create - now based on participantHash only
        const conversation = await Conversation.findOneAndUpdate(
            { participantHash },
            {
                $setOnInsert: {
                    participants: [buyerId, sellerId],
                    participantHash
                }
            },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );

        return res.status(200).json({
            success: true,
            data: conversation._id
        });
    } catch (e) {
        next(e);
    }
}

export async function getAllConversations(req, res, next) {
    try {
        const userId = req.user._id;
        let page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 10;

        // If page/limit is negative convert it to absolute value
        page = Math.abs(page);
        limit = Math.abs(limit);

        const skip = (page - 1) * limit;

        // Fetch limit + 1 to check for next page
        const conversations = await Conversation.find({
            participants: { $in: [userId] },
        })
            .populate("participants", "fullName email phone profilePic bio createdAt")
            .sort({ "lastMessage.createdAt": -1, createdAt: -1 })
            .skip(skip)
            .limit(limit + 1)
            .lean();

        const hasNextPage = conversations.length > limit;

        // Remove the extra document if it exists
        const data = hasNextPage ? conversations.slice(0, limit) : conversations;

        // Transform for caller-scoped unreadCount and isFavorite
        const transformedData = data.map((conv) => {
            const convObj = { ...conv };

            // Caller-scoped fields
            const callerIdStr = userId.toString();
            const unreadCount = convObj.unreadCounts[callerIdStr] ?? 0;
            const isFavorite = convObj.favoritedBy?.some((id) => id.toString() === callerIdStr) ?? false;

            // Strip raw and legacy fields
            delete convObj.unreadCounts;
            delete convObj.favoritedBy;

            // Assign computed fields
            convObj.unreadCount = unreadCount;
            convObj.isFavorite = isFavorite;

            return convObj;
        });

        return res.status(200).json({
            success: true,
            data: transformedData,
            pagination: {
                hasNextPage
            }
        });
    }
    catch (e) {
        next(e);
    }
}

export async function markConversationRead(req, res, next) {
    try {
        const userId = req.user._id;
        const { id: conversationId } = req.params;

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

        // Idempotently clear the caller's unread counter
        await Conversation.findByIdAndUpdate(conversationId, {
            $set: { [`unreadCounts.${userId}`]: 0 }
        });

        return res.status(200).json({
            success: true,
            data: {
                id: conversationId,
                unreadCount: 0
            }
        });
    }
    catch (e) {
        next(e);
    }
}

export async function toggleConversationFavorite(req, res, next) {
    try {
        const userId = req.user._id;
        const { id: conversationId } = req.params;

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

        // Determine current state, then apply the atomic toggle
        const isFavorite = conversation.favoritedBy.some(
            (id) => id.equals(userId)
        );
        const update = isFavorite
            ? { $pull: { favoritedBy: userId } }
            : { $addToSet: { favoritedBy: userId } };

        await Conversation.findByIdAndUpdate(conversationId, update);

        return res.status(200).json({
            success: true,
            data: {
                id: conversationId,
                isFavorite: !isFavorite
            }
        });
    }
    catch (e) {
        next(e);
    }
}