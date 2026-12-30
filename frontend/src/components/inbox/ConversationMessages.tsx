import { useLayoutEffect, useMemo, useRef } from "react";
import { getMessages } from "@/lib/apiCalls";
import { getInitials } from "@/lib/utils";
import type { ConversationType, Message as MessageData, ParticipantPreview } from "@/types/global";
import { useAuth } from "@clerk/react";
import { useQuery } from "@tanstack/react-query";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Message from "./Message";
import MessageListSkeleton from "./MessageListSkeleton";

interface ConversationMessagesProps {
    otherImageUrl: string;
    currentUserId: string;
    other: ParticipantPreview;
    conversation: ConversationType;
}

const ConversationMessages = ({ otherImageUrl, other, currentUserId, conversation }: ConversationMessagesProps) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Get user's token
    const { getToken } = useAuth();

    // Fetch messages for this conversation
    const { data, isLoading, isError, error, refetch } = useQuery({
        queryKey: ["messages", conversation._id],
        queryFn: async () => {
            const token = await getToken();

            return getMessages(token ?? "", conversation._id, 1, 30);
        }
    });

    const messages: MessageData[] = useMemo(() => {
        return data?.data ?? [];
    }, [data?.data]);

    // Scroll to bottom instantly when messages load or change
    useLayoutEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    const errorMessage =
        error instanceof Error && error.message
            ? error.message
            : "Please check your connection and try again.";

    return (
        <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-5 sm:px-6"
        >
            {/* ---- Loading ---- */}
            {isLoading && <MessageListSkeleton />}

            {/* ---- Error ---- */}
            {!isLoading && isError && (
                <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-error/10 text-error">
                        <AlertCircle className="size-6" />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-text">
                        Couldn't load messages
                    </p>
                    <p className="mt-1.5 max-w-64 text-xs leading-relaxed text-text-secondary">
                        {errorMessage}
                    </p>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => void refetch()}
                        className="mt-6 rounded-xl border-secondary/20 text-secondary hover:bg-secondary/5"
                    >
                        Try again
                    </Button>
                </div>
            )}

            {/* ---- Empty---- */}
            {!isLoading && !isError && messages.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="flex w-full max-w-[320px] flex-col items-center rounded-2xl border border-dashed border-border/60 bg-section/50 px-8 py-10">
                        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 ring-1 ring-inset ring-border/40">
                            {other.profilePic ? (
                                <img
                                    src={otherImageUrl}
                                    alt={other.fullName}
                                    className="size-full rounded-full object-cover"
                                />
                            ) : (
                                <span className="font-heading text-lg font-bold text-primary">
                                    {getInitials(other.fullName)}
                                </span>
                            )}
                        </div>
                        <h3 className="mt-6 font-heading text-base font-bold tracking-tight text-primary">
                            Start the conversation
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                            Ask about availability, request a viewing, or discuss next steps.
                        </p>
                    </div>
                </div>
            )}

            {/* ---- Messages list ---- */}
            {!isLoading && !isError && messages.length > 0 && (
                <ul
                    aria-label={`Messages with ${other.fullName}`}
                    className="flex flex-col gap-4"
                >
                    {messages.map((message) => (
                        <li
                            key={`${message.senderId._id}-${message.createdAt}`}
                        >
                            <Message
                                message={message}
                                isMine={message.senderId._id === currentUserId}
                            />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default ConversationMessages;
