import { Link } from "react-router";
import {
    ArrowLeft,
    Paperclip,
    Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
    cn,
    getOptimizedImageUrl,
    getInitials,
    getOtherParticipant,
    formatRelativeTime,
} from "@/lib/utils";
import type { ConversationType } from "@/types/global";

interface ConversationThreadPanelProps {
    conversation: ConversationType | null;
    currentUserId: string;
    onBack: () => void;
}


const ConversationThreadPanel = ({
    conversation,
    currentUserId,
    onBack,
}: ConversationThreadPanelProps) => {
    if (!conversation) {
        return (
            <section className="flex h-full flex-1 flex-col items-center justify-center bg-background px-6 text-center">
                <img
                    src="/images/two_people_chatting.webp"
                    alt="Two people chatting illustration"
                    className="h-auto w-full max-w-[280px] object-contain"
                />
                <h2 className="mt-8 font-heading text-2xl font-bold tracking-tight text-primary">
                    Your Inbox
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-secondary">
                    Select a conversation from the list to view messages and coordinate with property agents.
                </p>
                <Button
                    className="mt-8 rounded-xl px-6 font-semibold shadow-sm transition-all hover:shadow-md"
                    render={<Link to="/properties" />}
                >
                    Explore Properties
                </Button>
            </section>
        );
    }

    const other = getOtherParticipant(conversation, currentUserId);
    const lastMessage = conversation.lastMessage;
    const isMine = lastMessage?.senderId === currentUserId;
    const otherImageUrl = getOptimizedImageUrl(other.profilePic, {
        width: 100,
        height: 100,
        quality: "auto",
        format: "auto"
    })

    return (
        <section className="flex h-full min-w-0 flex-1 flex-col bg-background">
            {/* ---- Thread Header ---- */}
            <header className="z-10 flex flex-col border-b border-border bg-card/80 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
                    <div className="flex min-w-0 items-center gap-3">
                        <Button
                            onClick={onBack}
                            aria-label="Back to conversations"
                            variant="outline"
                            size="icon"
                            className="md:hidden"
                        >
                            <ArrowLeft className="size-4" />
                        </Button>

                        <div className="relative">
                            {other.profilePic ? (
                                <img
                                    src={otherImageUrl}
                                    alt={other.fullName}
                                    className="size-10 shrink-0 rounded-full border border-border object-cover"
                                />
                            ) : (
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-semibold text-primary">
                                    {getInitials(other.fullName)}
                                </div>
                            )}
                        </div>

                        <div className="min-w-0">
                            <h2 className="truncate font-heading text-sm font-bold text-primary sm:text-base">
                                {other.fullName}
                            </h2>
                            <p className="text-xs font-medium text-text-secondary">
                                Online
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* ---- Messages Area ---- */}
            <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
                {!lastMessage ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                        <div className="max-w-sm rounded-2xl border border-border bg-card px-6 py-5 shadow-xs">
                            <p className="font-heading text-sm font-semibold text-primary">
                                Start a conversation with {other.fullName}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                                Ask about property availability, schedule a viewing, or discuss next steps below.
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

            {/* ---- Composer Bar ---- */}
            <div className="border-t border-border bg-card/50 p-4 backdrop-blur-sm sm:px-6">
                <div className="mx-auto flex max-w-4xl flex-col gap-3">
                    <div className="flex items-end gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label="Attach file"
                            className="size-11 shrink-0 rounded-xl text-text-secondary hover:bg-section hover:text-primary"
                        >
                            <Paperclip className="size-5" />
                        </Button>

                        <div className="relative flex-1">
                            <Textarea
                                placeholder={`Message ${other.fullName}...`}
                                aria-label={`Message ${other.fullName}`}
                                rows={1}
                                className="min-h-[44px] w-full resize-none overflow-y-auto rounded-2xl border-border/60 bg-section/50! py-3 text-base sm:text-sm transition-all focus-visible:ring-secondary focus-visible:ring-offset-0"
                            />
                        </div>

                        <Button
                            type="button"
                            size="icon"
                            aria-label="Send message"
                            className={cn(
                                "size-11 shrink-0 rounded-xl shadow-lg transition-all active:scale-95",
                            )}
                        >
                            <Send className="size-5" />
                        </Button>
                    </div>
                </div>
                <p className="mt-2 text-center text-[10px] font-medium text-text-secondary/60">
                    Press Enter to send, Shift + Enter for new line
                </p>
            </div>
        </section>
    );
};

export default ConversationThreadPanel;