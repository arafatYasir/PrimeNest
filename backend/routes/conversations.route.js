import { Router } from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import upload from "../config/multer.js";
import { findOrCreateConversation, getAllConversations, markConversationRead, toggleConversationFavorite } from "../controllers/conversations.controller.js";
import { createMessage, getMessages } from "../controllers/messages.controller.js";

const conversationRouter = Router();

// Get All Conversations
conversationRouter.get("/", protectRoute, getAllConversations);

// Find Or Create New Conversation
conversationRouter.post("/", protectRoute, findOrCreateConversation);

// Create a new message
conversationRouter.post("/:id/messages", protectRoute, upload.single("file"), createMessage);

// Get all messages
conversationRouter.get("/:id/messages", protectRoute, getMessages);

// Mark conversation as read for the caller
conversationRouter.patch("/:id/read", protectRoute, markConversationRead);

// Toggle favorite state for the caller
conversationRouter.patch("/:id/favorite", protectRoute, toggleConversationFavorite);

export default conversationRouter;