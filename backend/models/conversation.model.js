import mongoose, { Schema } from "mongoose";

const conversationSchema = new Schema(
    {
        participants: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true
            }
        ],
        participantHash: {
            type: String,
            required: true,
        },
        lastMessage: {
            text: {
                type: String,
            },
            senderId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            },
            createdAt: {
                type: Date
            }
        },
        unreadCounts: {
            type: Map,
            of: Number,
            default: {}
        },
        favoritedBy: {
            type: [
                {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User"
                }
            ],
            default: []
        },
        lastActivityAt: {
            type: Date,
            default: () => new Date()
        }
    },
    {
        timestamps: true
    }
);

conversationSchema.index({ participantHash: 1 }, { unique: true });
conversationSchema.index({ participants: 1, lastActivityAt: -1, _id: -1 });

const Conversation = mongoose.model("Conversation", conversationSchema);
export default Conversation;