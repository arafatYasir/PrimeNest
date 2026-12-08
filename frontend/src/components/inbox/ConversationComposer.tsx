import { Paperclip, SendHorizontal, Smile } from "lucide-react"
import { Button } from "../ui/button"
import { Textarea } from "../ui/textarea"
import type { ConversationType } from "@/types/global"
import { getOtherParticipant } from "@/lib/utils";
import { useState } from "react";
import { messageSchema, type MessageValues } from "@/lib/validations";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@clerk/react";
import { sendMessage } from "@/lib/apiCalls";

interface ConversationResponse {
    data: ConversationType[]
};

interface ConversationComposerProps {
    conversation: ConversationType;
    currentUserId: string;
};

const ConversationComposer = ({ conversation, currentUserId }: ConversationComposerProps) => {
    const [text, setText] = useState("");
    const queryClient = useQueryClient();

    const other = getOtherParticipant(conversation, currentUserId);

    // Get the user's token
    const { getToken } = useAuth();

    // Message sending mutation
    const { mutate, isPending } = useMutation({
        mutationFn: async (message: MessageValues) => {
            const token = await getToken();
            return sendMessage(token ?? "", conversation._id, message)
        },
        onSuccess: (data) => {
            setText("");

            // Update the conversations cache to show the new message immediately
            queryClient.setQueryData<ConversationResponse>(["conversations", currentUserId], (old) => {
                if (!old || !old.data) return old;

                return {
                    ...old,
                    data: old.data.map((c) =>
                        c._id === conversation._id
                            ? {
                                ...c,
                                lastMessage: {
                                    text: data.data.text,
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
        onError: (error) => {
            toast.error(error.message, {
                className: "text-error!"
            });
        }
    })

    // Functions
    const handleSend = async () => {
        // Validate message contents
        const result = messageSchema.safeParse({ text });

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
            <div className="border rounded-lg flex flex-col">
                <Textarea
                    placeholder={`Message ${other.fullName}...`}
                    aria-label={`Message ${other.fullName}`}
                    rows={1}
                    className="w-full resize-none py-3 text-sm border-0 rounded-none"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                />

                <div className="flex justify-between bg-background/50 p-1">
                    <div className="flex items-center">
                        <Button
                            variant="ghost"
                            size="icon-lg"
                            aria-label="Attach file"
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
                            disabled={!text.trim() || isPending}
                            className="size-10 shrink-0 rounded-full transition-all active:scale-95"
                            onClick={handleSend}
                        >
                            <SendHorizontal className="size-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ConversationComposer