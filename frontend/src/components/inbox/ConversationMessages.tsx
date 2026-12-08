import { getMessages } from "@/lib/apiCalls";
import { cn, formatRelativeTime, getInitials } from "@/lib/utils"
import type { ConversationType, Message, ParticipantPreview } from "@/types/global";
import { useAuth } from "@clerk/react";
import { useQuery } from "@tanstack/react-query";

interface ConversationMessagesProps {
    otherImageUrl: string;
    currentUserId: string;
    other: ParticipantPreview;
    conversation: ConversationType;
}

const ConversationMessages = ({ otherImageUrl, other, currentUserId, conversation }: ConversationMessagesProps) => {
    // Get user's token
    const { getToken } = useAuth();

    // Fetch messages for this conversation
    const { data } = useQuery({
        queryKey: [`messages-${conversation._id}`],
        queryFn: async () => {
            const token = await getToken();

            return getMessages(token ?? "", conversation._id, 1, 30);
        }
    });

    const lastMessage = conversation.lastMessage;
    const isMine = lastMessage?.senderId === currentUserId;

    const messages: Message[] = data?.data ?? [];
    console.log(messages);

    return (
        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
            {!lastMessage ? (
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
            ) : (
                <div className="mx-auto flex max-w-3xl flex-col gap-3">
                    <div
                        className={cn(
                            "flex flex-col",
                            isMine ? "items-end" : "items-start"
                        )}
                    >
                        <div
                            className={cn(
                                "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-xs sm:max-w-[70%]",
                                isMine
                                    ? "rounded-br-xs bg-primary text-primary-foreground"
                                    : "rounded-bl-xs border border-border bg-card text-text"
                            )}
                        >
                            <p className="whitespace-pre-wrap break-words">
                                {lastMessage.text}
                            </p>
                        </div>
                        <span className="mt-1 px-1 text-[11px] text-text-secondary">
                            {formatRelativeTime(lastMessage.createdAt)}
                        </span>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ConversationMessages