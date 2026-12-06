import { cn, formatRelativeTime, getInitials, getOptimizedImageUrl, getOtherParticipant } from "@/lib/utils"
import type { ConversationType } from "@/types/global";

interface ConversationProps {
    conversation: ConversationType;
    onSelectConversation: (conversationId: string) => void;
    currentUserId: string;
    selectedId: string | null;
}

const Conversation = ({ conversation, onSelectConversation, currentUserId, selectedId }: ConversationProps) => {
    const other = getOtherParticipant(conversation, currentUserId);
    const isSelected = conversation._id === selectedId;
    const hasUnread = conversation.unreadCount > 0;
    const timestamp = formatRelativeTime(
        conversation.lastMessage?.createdAt ?? conversation.updatedAt ?? conversation.createdAt
    );
    const imageUrl = getOptimizedImageUrl(other.profilePic, {
        width: 100,
        height: 100,
        quality: "auto",
        format: "auto"
    });

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => onSelectConversation(conversation._id)}
                className={cn(
                    "flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors cursor-pointer",
                    isSelected
                        ? "bg-primary/6"
                        : "hover:bg-section/80"
                )}
            >
                {isSelected && (
                    <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-0.75 bg-primary"
                    />
                )}

                {/* Avatar */}
                <div className="relative shrink-0">
                    {other.profilePic ? (
                        <img
                            src={imageUrl}
                            alt={other.fullName}
                            loading="lazy"
                            className="size-11 rounded-full border border-border object-cover"
                        />
                    ) : (
                        <div className="flex size-11 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-semibold text-primary">
                            {getInitials(other.fullName)}
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <span
                            className={cn(
                                "truncate font-heading text-sm",
                                hasUnread || isSelected
                                    ? "font-semibold text-primary"
                                    : "font-medium text-text"
                            )}
                        >
                            {other.fullName}
                        </span>
                        <span
                            className={cn(
                                "shrink-0 text-[11px]",
                                hasUnread
                                    ? "font-semibold text-secondary"
                                    : "text-text-secondary"
                            )}
                        >
                            {timestamp}
                        </span>
                    </div>

                    <div className="mt-0.5 flex items-center justify-between gap-2">
                        <p
                            className={cn(
                                "truncate text-xs",
                                conversation.lastMessage?.text
                                    ? hasUnread
                                        ? "font-medium text-text"
                                        : "text-text-secondary"
                                    : "italic text-text-secondary/80"
                            )}
                        >
                            {conversation.lastMessage?.text ??
                                "No messages yet"}
                        </p>

                        {hasUnread && (
                            <span className="inline-flex h-4.5 min-w-4.5 shrink-0 items-center justify-center rounded-full bg-secondary px-1.5 text-[10px] font-semibold text-white">
                                {
                                    conversation.unreadCount > 99 ? "99+" : conversation.unreadCount
                                }
                            </span>
                        )}
                    </div>
                </div>
            </button>
        </div >
    )
}

export default Conversation