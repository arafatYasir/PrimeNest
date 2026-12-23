import { FileText, Paperclip, SendHorizontal, Smile, X } from "lucide-react"
import { Button } from "../ui/button"
import { Textarea } from "../ui/textarea"
import type { ConversationType, Message } from "@/types/global"
import { formatFileSize, getOtherParticipant } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { messageSchema, type MessageValues } from "@/lib/validations";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@clerk/react";
import { sendMessage } from "@/lib/apiCalls";
import { ACCEPTED_MIME_TYPES, validateAttachment, type AttachmentCategory } from "@/lib/fileValidation";

interface StagedAttachment {
    file: File;
    category: AttachmentCategory;
    previewUrl: string;
};

interface ConversationResponse {
    data: ConversationType[]
};

interface MessagesResponse {
    data: Message[]
};

interface ConversationComposerProps {
    conversation: ConversationType;
    currentUserId: string;
};

const ConversationComposer = ({ conversation, currentUserId }: ConversationComposerProps) => {
    const [text, setText] = useState("");
    const [attachment, setAttachment] = useState<StagedAttachment | null>(null);
    const attachmentRef = useRef<StagedAttachment | null>(null);
    const pendingUrlRef = useRef<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const queryClient = useQueryClient();

    const other = getOtherParticipant(conversation, currentUserId);
    const me = conversation.participants.find((p) => p._id === currentUserId);

    // Get the user's token
    const { getToken } = useAuth();

    useEffect(() => {
        return () => {
            if (pendingUrlRef.current) {
                URL.revokeObjectURL(pendingUrlRef.current);
                pendingUrlRef.current = null;
            }
            if (attachmentRef.current) {
                URL.revokeObjectURL(attachmentRef.current.previewUrl);
                attachmentRef.current = null;
            }
        }
    }, []);

    const stageFile = (file: File | null | undefined) => {
        if (!file) return;

        // one attachment at a time, from any input path
        if (attachment) {
            toast.error("Remove the current attachment first", { className: "text-error!" });
            return;
        }

        // client-side validation before staging
        const result = validateAttachment(file);
        if (result.ok === false) {
            toast.error(result.error, { className: "text-error!" });
            return;
        }

        const next = {
            file,
            category: result.category,
            previewUrl: URL.createObjectURL(file)
        };
        attachmentRef.current = next;
        setAttachment(next);
    };

    const removeAttachment = () => {
        if (!attachment) return;
        URL.revokeObjectURL(attachment.previewUrl);
        attachmentRef.current = null;
        setAttachment(null);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        stageFile(e.target.files?.[0]);
        e.target.value = "";
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        stageFile(e.dataTransfer.files[0]);
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
        const image = Array.from(e.clipboardData.files).find((f) => f.type.startsWith("image/"));
        if (image) {
            e.preventDefault();
            stageFile(image);
        }
    };

    // Message sending mutation with optimistic cache updates
    const { mutate, isPending } = useMutation({
        mutationFn: async (message: MessageValues) => {
            const token = await getToken();
            return sendMessage(token ?? "", conversation._id, message)
        },
        onMutate: async (variables) => {
            const messagesKey = ["messages", conversation._id];
            const conversationsKey = ["conversations", currentUserId];

            // Cancel outgoing queries for messages and conversations to avoid stale overwrites
            await Promise.all([
                queryClient.cancelQueries({ queryKey: messagesKey }),
                queryClient.cancelQueries({ queryKey: conversationsKey })
            ]);

            // Snapshot the current cache state for rollback
            const previousMessages = queryClient.getQueryData<MessagesResponse>(messagesKey);
            const previousConversations = queryClient.getQueryData<ConversationResponse>(conversationsKey);

            // Clear the textarea and detach the staged attachment: the blob URL's
            const stagedAttachment = attachment;
            pendingUrlRef.current = attachment?.previewUrl ?? null;
            attachmentRef.current = null;
            setText("");
            setAttachment(null);

            // Insert a temporary "pending" message with a temp ID
            const now = new Date().toISOString();
            const optimisticMessage: Message = {
                _id: `temp-${crypto.randomUUID()}`,
                conversationId: conversation._id,
                senderId: {
                    _id: currentUserId,
                    fullName: me?.fullName ?? "",
                    profilePic: me?.profilePic ?? ""
                },
                text: variables.text,
                createdAt: now,
                updatedAt: now
            };
            if (variables.file) {
                optimisticMessage.mediaContent = stagedAttachment?.previewUrl;
                optimisticMessage.mediaType = stagedAttachment?.category;
                optimisticMessage.fileName = variables.file.name;
                optimisticMessage.fileSize = variables.file.size;
            }
            const optimisticMessageId = optimisticMessage._id;

            queryClient.setQueryData<MessagesResponse>(messagesKey, (old) => {
                if (!old || !old.data) return old;

                return {
                    ...old,
                    data: [...old.data, optimisticMessage]
                }
            });

            // Optimistically re-order the conversations list and update last message
            queryClient.setQueryData<ConversationResponse>(conversationsKey, (old) => {
                if (!old || !old.data) return old;

                const activeIndex = old.data.findIndex((c) => c._id === conversation._id);
                const active = activeIndex !== -1 ? old.data[activeIndex] : conversation;
                const others = activeIndex !== -1
                    ? [...old.data.slice(0, activeIndex), ...old.data.slice(activeIndex + 1)]
                    : old.data;

                return {
                    ...old,
                    data: [
                        {
                            ...active,
                            lastMessage: {
                                text: variables.text || variables.file?.name || "",
                                senderId: currentUserId,
                                createdAt: now
                            },
                            unreadCount: 0
                        },
                        ...others
                    ]
                }
            });

            // Context used for rollback
            return {
                previousMessages,
                previousConversations,
                optimisticMessageId,
                text: variables.text,
                attachment: stagedAttachment
            };
        },
        onSuccess: (data, _variables, context) => {
            // Replace the temporary message with the official server response,
            queryClient.setQueryData<MessagesResponse>(["messages", conversation._id], (old) => {
                if (!old || !old.data) return old;

                const withoutOptimisticMessage = old.data.filter((m) => m._id !== context?.optimisticMessageId);

                return {
                    ...old,
                    data: [...withoutOptimisticMessage, data.data]
                }
            });

            // The bubble now carries the server URL; release the blob preview
            if (context?.attachment) {
                URL.revokeObjectURL(context.attachment.previewUrl);
            }
            if (context?.attachment && pendingUrlRef.current === context.attachment.previewUrl) {
                pendingUrlRef.current = null;
            }

            // Update the conversations cache to show the new message immediately as last message
            queryClient.setQueryData<ConversationResponse>(["conversations", currentUserId], (old) => {
                if (!old || !old.data) return old;

                return {
                    ...old,
                    data: old.data.map((c) =>
                        c._id === conversation._id
                            ? {
                                ...c,
                                lastMessage: {
                                    text: data.data.text || data.data.fileName || "",
                                    senderId: currentUserId,
                                    createdAt: data.data.createdAt
                                },
                                unreadCount: 0
                            }
                            : c
                    )
                };
            });
        },
        onError: (error, _variables, context) => {
            // Rollback the query cache to the snapshot state
            if (context) {
                queryClient.setQueryData<MessagesResponse>(["messages", conversation._id], context.previousMessages);
                queryClient.setQueryData<ConversationResponse>(["conversations", currentUserId], context.previousConversations);

                // Restore the failed message text for retry
                setText(context.text);

                // Re-stage the attachment from the context snapshot; the blob URL is
                if (context.attachment) {
                    if (attachmentRef.current && attachmentRef.current.previewUrl !== context.attachment.previewUrl) {
                        URL.revokeObjectURL(attachmentRef.current.previewUrl);
                    }
                    attachmentRef.current = context.attachment;
                    setAttachment(context.attachment);
                }
                pendingUrlRef.current = null;
            }

            toast.error(error.message, {
                className: "text-error!"
            });
        }
    })

    // Functions
    const handleSend = async () => {
        if ((!text.trim() && !attachment) || isPending) return;

        // Validate message contents
        const result = messageSchema.safeParse({ text, file: attachment?.file });

        if (!result.success) {
            result.error.issues.forEach((issue) => toast.error(issue.message, { className: "text-error!" }));
            return;
        }

        // Send message
        mutate(result.data);
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();

            if (!isPending) {
                handleSend();
            }
        }
    }

    return (
        <div className="border-t bg-card p-4 sm:px-6">
            <div
                className="border rounded-lg flex flex-col"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
            >
                <Textarea
                    placeholder={`Message ${other.fullName}...`}
                    aria-label={`Message ${other.fullName}`}
                    rows={1}
                    className="w-full resize-none py-3 text-sm border-0 rounded-none"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onPaste={handlePaste}
                    onKeyDown={handleKeyDown}
                />

                {attachment && (
                    <div className="flex items-center gap-3 border-b bg-background/50 px-3 py-2.5">
                        {attachment.category === "image" ? (
                            <img
                                src={attachment.previewUrl}
                                alt={attachment.file.name}
                                className="h-12 w-12 shrink-0 rounded-lg object-cover"
                            />
                        ) : attachment.category === "video" ? (
                            <video
                                src={attachment.previewUrl}
                                muted
                                playsInline
                                className="h-12 w-12 shrink-0 rounded-lg object-cover"
                            />
                        ) : (
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-section">
                                <FileText className="size-6 text-text-secondary" aria-hidden />
                            </span>
                        )}

                        {attachment.category === "raw" && (
                            <span className="flex min-w-0 flex-1 flex-col">
                                <span className="truncate text-sm font-medium">{attachment.file.name}</span>
                                <span className="text-xs text-text-secondary">{formatFileSize(attachment.file.size)}</span>
                            </span>
                        )}

                        <span className="ml-auto rounded-full bg-section px-2 py-0.5 text-[11px] font-medium capitalize text-text-secondary">
                            {attachment.category === "raw" ? "File" : attachment.category}
                        </span>

                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Remove attachment"
                            onClick={removeAttachment}
                            className="shrink-0 rounded-full"
                        >
                            <X className="size-4" />
                        </Button>
                    </div>
                )}

                <div className="flex justify-between bg-background/50 p-1">
                    <div className="flex items-center">
                        <Button
                            variant="ghost"
                            size="icon-lg"
                            aria-label="Attach file"
                            onClick={() => fileInputRef.current?.click()}
                            className="rounded-full size-10"
                        >
                            <Paperclip className="size-5" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon-lg"
                            aria-label="Add emoji"
                            className="rounded-full size-10"
                        >
                            <Smile className="size-5" />
                        </Button>
                    </div>

                    <div>
                        <Button
                            variant="secondary"
                            size="icon-lg"
                            aria-label="Send message"
                            disabled={(!text.trim() && !attachment) || isPending}
                            className="size-10 shrink-0 rounded-full transition-all active:scale-95"
                            onClick={handleSend}
                        >
                            <SendHorizontal className="size-5" />
                        </Button>
                    </div>
                </div>
            </div>

            <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_MIME_TYPES.join(",")}
                onChange={handleFileChange}
                className="hidden"
                tabIndex={-1}
                aria-hidden
            />
        </div>
    )
}

export default ConversationComposer