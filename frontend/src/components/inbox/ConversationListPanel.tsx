import { Link } from "react-router";
import { ArrowLeft, MessageSquare, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ConversationType } from "@/types/global";
import ConversationSkeleton from "./ConversationSkeleton";
import { inboxTabs } from "@/lib/data";
import Conversation from "./Conversation";

interface ConversationListPanelProps {
    conversations: ConversationType[];
    currentUserId?: string;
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
    const totalUnread = conversations.reduce(
        (sum, conv) => sum + (conv.unreadCount > 0 ? 1 : 0),
        0
    );

    return (
        <aside className="flex h-full w-full shrink-0 flex-col border-r border-border bg-card md:w-85 lg:w-95">
            {/* ---- Header ---- */}
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3.5">
                <div className="flex items-center gap-2.5">
                    <Link
                        to="/"
                        aria-label="Back to PrimeNest home"
                    >
                        <Button variant="outline">
                            <ArrowLeft className="size-4" />
                        </Button>
                    </Link>
                    <h1 className="font-heading text-lg font-bold tracking-tight text-primary">
                        Messages
                    </h1>
                    {totalUnread > 0 && (
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1.5 text-[11px] font-semibold text-white">
                            {totalUnread}
                        </span>
                    )}
                </div>

                <Link
                    to="/properties"
                    className="text-xs font-medium text-text-secondary transition-colors hover:text-primary"
                >
                    Browse listings
                </Link>
            </div>

            {/* ---- Search & Filter Tabs ---- */}
            <div className="space-y-3 border-b border-border px-4 py-3">
                <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-secondary" />
                    <Input
                        type="text"
                        placeholder="Search by name or message..."
                        aria-label="Search conversations"
                        className="h-9 bg-section/70! pl-9 text-xs sm:text-sm"
                    />
                </div>

                <Tabs defaultValue="all">
                    <TabsList className="grid w-full grid-cols-3 bg-section p-1 shadow-none">
                        {inboxTabs.map((tab, idx) => (
                            <TabsTrigger key={idx} value={tab} className="rounded-lg text-xs">
                                {tab.charAt(0).toUpperCase() + tab.substring(1)}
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
                            className="mt-4"
                        >
                            Try again
                        </Button>
                    </div>
                )}

                {!isLoading && !isError && conversations.length === 0 && (
                    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                        <div className="flex size-11 items-center justify-center rounded-full bg-section text-text-secondary">
                            <MessageSquare className="size-5" />
                        </div>
                        <p className="mt-3 text-sm font-medium text-text">
                            No conversations yet
                        </p>
                        <p className="mt-1 max-w-60 text-xs leading-relaxed text-text-secondary">
                            Contact an agent on any property to start chatting.
                        </p>
                    </div>
                )}

                {!isLoading && !isError && conversations.length > 0 && (
                    <div className="divide-y divide-border/60">
                        {conversations.map((conv) => (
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
