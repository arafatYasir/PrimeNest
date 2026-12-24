import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, MessageSquare, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ConversationType } from "@/types/global";
import ConversationSkeleton from "./ConversationSkeleton";
import { inboxTabs } from "@/lib/data";
import { getOtherParticipant } from "@/lib/utils";
import Conversation from "./Conversation";

interface ConversationListPanelProps {
    conversations: ConversationType[];
    currentUserId: string;
    selectedId: string | null;
    isLoading: boolean;
    isError: boolean;
    errorMessage?: string;
    onSelectConversation: (conversationId: string) => void;
    onRetry: () => void;
}

const ConversationListPanel = ({
    conversations,
    currentUserId,
    selectedId,
    isLoading,
    isError,
    errorMessage,
    onSelectConversation,
    onRetry,
}: ConversationListPanelProps) => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("all");

    const filteredConversations = useMemo(() => {
        let filtered = conversations;

        // Tab Filtering
        if (activeTab === "unread") {
            filtered = filtered.filter((conv) => conv.unreadCount > 0);
        }

        if (activeTab === "favourites") {
            filtered = filtered.filter((conv) => conv.isFavorite === true);
        }

        // Search Filtering
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();

            filtered = filtered.filter((conv) => {
                const other = getOtherParticipant(conv, currentUserId);
                const fullNameMatch = other.fullName.toLowerCase().includes(query);
                const messageMatch = conv.lastMessage?.text?.toLowerCase().includes(query);

                return fullNameMatch || messageMatch;
            });
        }

        return filtered;
    }, [conversations, activeTab, searchQuery, currentUserId]);

    const totalUnread = conversations.reduce(
        (sum, conv) => sum + (conv.unreadCount > 0 ? 1 : 0),
        0
    );

    const emptyState = (() => {
        if (searchQuery.trim()) {
            return {
                title: "No results found",
                description:
                    "Try adjusting your search or filters to find what you're looking for.",
            };
        }
        if (activeTab === "unread") {
            return {
                title: "No unread conversations",
                description: "You're all caught up.",
            };
        }
        if (activeTab === "favourites") {
            return {
                title: "No favorites yet",
                description: "Tap the star on any conversation",
            };
        }
        return {
            title: "No results found",
            description:
                "Try adjusting your search or filters to find what you're looking for.",
        };
    })();

    return (
        <aside
            aria-label="Conversations"
            className="flex h-full w-full shrink-0 flex-col border-r border-border bg-card md:w-85 lg:w-95"
        >
            {/* ---- Header ---- */}
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-4.5">
                <div className="flex items-center gap-2.5">
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Back to home"
                        onClick={() => navigate("/")}
                    >
                        <ArrowLeft className="size-4" />
                    </Button>

                    <h1 className="font-heading text-lg font-bold tracking-tight text-primary">
                        Messages
                    </h1>

                    {totalUnread > 0 && (
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1.5 text-[11px] font-semibold text-white">
                            {totalUnread}
                        </span>
                    )}
                </div>
            </div>

            {/* ---- Search & Filter Tabs ---- */}
            <div className="space-y-3 border-b border-border px-4 py-3">
                <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-secondary" />

                    <Input
                        type="text"
                        placeholder="Search conversations..."
                        aria-label="Search conversations"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="h-10 bg-section/50 pl-9 pr-8 text-base sm:text-sm focus-visible:ring-secondary"
                    />

                    {searchQuery && (
                        <button
                            type="button"
                            aria-label="Clear search query"
                            onClick={() => setSearchQuery("")}
                            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-text-secondary hover:bg-section hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50 cursor-pointer"
                        >
                            <X className="size-3.5" />
                        </button>
                    )}
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="grid w-full grid-cols-3 bg-section p-1 shadow-none">
                        {inboxTabs.map((tab) => (
                            <TabsTrigger
                                key={tab}
                                value={tab}
                                className="text-xs font-medium capitalize data-active:bg-secondary"
                            >
                                {tab}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
            </div>

            {/* ---- Conversation List ---- */}
            <div className="flex-1 overflow-y-auto">
                {isLoading && (
                    <div className="divide-y divide-border/60">
                        {Array.from({ length: 5 }).map((_, idx) => (
                            <ConversationSkeleton key={idx} />
                        ))}
                    </div>
                )}

                {!isLoading && isError && (
                    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                        <p className="text-sm font-medium text-text">
                            Could not load conversations
                        </p>
                        <p className="mt-1 text-xs text-text-secondary">
                            {errorMessage || "Please check your connection and try again."}
                        </p>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={onRetry}
                            className="mt-4 rounded-xl border-secondary/20 text-secondary hover:bg-secondary/5"
                        >
                            Try again
                        </Button>
                    </div>
                )}

                {!isLoading && !isError && conversations.length === 0 && (
                    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                        <div className="flex size-12 items-center justify-center rounded-2xl bg-section text-text-secondary">
                            <MessageSquare className="size-6" />
                        </div>
                        <p className="mt-4 text-sm font-semibold text-text">
                            No conversations yet
                        </p>
                        <p className="mt-1.5 max-w-60 text-xs leading-relaxed text-text-secondary">
                            Contact an agent on any property to start chatting.
                        </p>
                        <Button
                            variant="outline"
                            size="sm"
                            className="mt-6 rounded-xl border-secondary/20 text-secondary hover:bg-secondary/5"
                            render={<Link to="/properties" />}
                        >
                            Browse Listings
                        </Button>
                    </div>
                )}

                {!isLoading && !isError && conversations.length > 0 && filteredConversations.length === 0 && (
                    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                        <div className="flex size-12 items-center justify-center rounded-2xl bg-section text-text-secondary/50">
                            <Search className="size-6" />
                        </div>
                        <p className="mt-4 text-sm font-semibold text-text">
                            {emptyState.title}
                        </p>
                        <p className="mt-1.5 max-w-60 text-xs leading-relaxed text-text-secondary">
                            {emptyState.description}
                        </p>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                setSearchQuery("");
                                setActiveTab("all");
                            }}
                            className="mt-4 text-xs font-medium text-secondary hover:bg-secondary/5"
                        >
                            Clear filters
                        </Button>
                    </div>
                )}

                {!isLoading && !isError && filteredConversations.length > 0 && (
                    <div className="divide-y divide-border/60">
                        {filteredConversations.map((conv) => (
                            <Conversation
                                key={conv._id}
                                currentUserId={currentUserId}
                                conversation={conv}
                                selectedId={selectedId}
                                onSelectConversation={onSelectConversation}
                            />
                        ))}
                    </div>
                )}
            </div>
        </aside>
    );
};

export default ConversationListPanel;
