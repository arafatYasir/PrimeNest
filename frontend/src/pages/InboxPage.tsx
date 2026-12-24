import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { useAuth } from "@clerk/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchConversations } from "@/lib/apiCalls";
import { useAuthStore } from "@/stores/useAuthStore";
import type { ConversationType } from "@/types/global";
import ConversationListPanel from "@/components/inbox/ConversationListPanel";
import ConversationThreadPanel from "@/components/inbox/ConversationThreadPanel";

interface ConversationResponse {
    data: ConversationType[]
}

const InboxPage = () => {
    const user = useAuthStore((state) => state.user);
    const { getToken } = useAuth();
    const queryClient = useQueryClient();
    
    const [searchParams, setSearchParams] = useSearchParams();

    const selectedId = searchParams.get("conversationId");

    // Mark unread count to 0 when a chat thread is opened
    useEffect(() => {
        if (!selectedId || !user?._id) return;

        queryClient.setQueryData<ConversationResponse>(
            ["conversations", user._id],
            (old) => {
                if (!old?.data) return old;

                let changed = false;
                const data = old.data.map((c) => {
                    if (c._id === selectedId && c.unreadCount !== 0) {
                        changed = true;
                        return { ...c, unreadCount: 0 };
                    }
                    return c;
                });

                return changed ? { ...old, data } : old;
            }
        );
    }, [selectedId, user?._id, queryClient]);

    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: ["conversations", user?._id],
        enabled: Boolean(user?._id),
        queryFn: async ({ signal }) => {
            const token = await getToken();
            return fetchConversations(token ?? "", 1, 50, signal);
        }
    });

    const conversations: ConversationType[] = data?.data ?? [];

    const selectedConversation =
        conversations.find((conv) => conv._id === selectedId) ?? null;

    const handleSelectConversation = (conversationId: string) => {
        setSearchParams({ conversationId });
    };

    const handleBackToList = () => {
        setSearchParams({}, { replace: true });
    };

    return (
        <div className="flex h-full w-full overflow-hidden bg-background">
            {/* ---- Left Panel: Conversations List ---- */}
            <div
                className={
                    selectedConversation
                        ? "hidden h-full md:flex"
                        : "flex h-full w-full md:w-auto"
                }
            >
                <ConversationListPanel
                    conversations={conversations}
                    currentUserId={user?._id ?? ""}
                    selectedId={selectedConversation?._id ?? null}
                    isLoading={isLoading}
                    isError={isError}
                    errorMessage={
                        error instanceof Error ? error.message : undefined
                    }
                    onSelectConversation={handleSelectConversation}
                    onRetry={() => {
                        void refetch();
                    }}
                />
            </div>

            {/* ---- Right Panel: Conversation Thread ---- */}
            <div
                className={
                    selectedConversation
                        ? "flex h-full min-w-0 flex-1"
                        : "hidden h-full min-w-0 flex-1 md:flex"
                }
            >
                <ConversationThreadPanel
                    conversation={selectedConversation}
                    currentUserId={user?._id ?? ""}
                    onBack={handleBackToList}
                />
            </div>
        </div>
    );
};

export default InboxPage;
