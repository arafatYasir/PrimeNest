import { Star } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@clerk/react";
import { cn, formatRelativeTime, getInitials, getOptimizedImageUrl, getOtherParticipant } from "@/lib/utils";
import type { ConversationType } from "@/types/global";
import { toggleConversationFavorite } from "@/lib/apiCalls";
import { toast } from "sonner";

interface ConversationResponse {
    data: ConversationType[]
}

interface ConversationProps {
    conversation: ConversationType;
    onSelectConversation: (conversationId: string) => void;
    currentUserId: string;
    selectedId: string | null;
}

const Conversation = ({
    conversation,
    onSelectConversation,
    currentUserId,
    selectedId,
}: ConversationProps) => {
    const { getToken } = useAuth();
    const queryClient = useQueryClient();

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

    // Favorite toggle with optimistic cache update
    const { mutate: toggleFavorite, isPending: isFavoritePending } = useMutation({
        mutationFn: async () => {
            const token = await getToken();
            return toggleConversationFavorite(token ?? "", conversation._id);
        },
        onMutate: async () => {
            const conversationsKey = ["conversations", currentUserId];

            await queryClient.cancelQueries({ queryKey: conversationsKey });

            // Snapshot the current cache state for rollback
            const previousConversations = queryClient.getQueryData<ConversationResponse>(conversationsKey);

            // Optimistically flip the favorite state
            queryClient.setQueryData<ConversationResponse>(conversationsKey, (old) => {
                if (!old || !old.data) return old;

                return {
                    ...old,
                    data: old.data.map((c) =>
                        c._id === conversation._id
                            ? { ...c, isFavorite: !c.isFavorite }
                            : c
                    )
                };
            });

            return { previousConversations };
        },
        onSuccess: (data) => {
            // Sync from the server response
            queryClient.setQueryData<ConversationResponse>(["conversations", currentUserId], (old) => {
                if (!old || !old.data) return old;

                return {
                    ...old,
                    data: old.data.map((c) =>
                        c._id === conversation._id
                            ? { ...c, isFavorite: data.isFavorite }
                            : c
                    )
                };
            });
        },
        onError: (error, _variables, context) => {
            // Rollback the query cache to the snapshot state
            if (context) {
                queryClient.setQueryData<ConversationResponse>(["conversations", currentUserId], context.previousConversations);
            }

            toast.error(error.message, {
                className: "text-error!"
            });
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["conversations", currentUserId] });
        }
    });

    return (
        <div
            role="button"
            tabIndex={0}
            onClick={() => onSelectConversation(conversation._id)}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectConversation(conversation._id);
                }
            }}
            aria-current={isSelected ? "true" : undefined}
            aria-disabled={isFavoritePending}
            className={cn(
                "flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50 focus-visible:ring-offset-2 cursor-pointer",
                isSelected ? "bg-primary/8 font-medium" : "hover:bg-section/80"
            )}
        >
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
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite();
                            }}
                            aria-label={conversation.isFavorite ? "Unfavorite conversation" : "Favorite conversation"}
                            aria-pressed={conversation.isFavorite}
                            disabled={isFavoritePending}
                            className="text-text-secondary hover:text-amber-500 transition-colors"
                        >
                            <Star
                                className={cn("size-4", conversation.isFavorite ? "fill-amber-500 text-amber-500" : "")}
                                aria-hidden
                            />
                        </button>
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
                        {conversation.lastMessage?.text ?? "No messages yet"}
                    </p>

                    {hasUnread && (
                        <span className="inline-flex h-4.5 min-w-4.5 shrink-0 items-center justify-center rounded-full bg-secondary px-1.5 text-[10px] font-semibold text-white">
                            {conversation.unreadCount > 99 ? "99+" : conversation.unreadCount}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Conversation;