import { ArrowLeft, Paperclip, Send, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn, formatRelativeTime, getOptimizedImageUrl } from "@/lib/utils";
import type { ConversationType } from "@/types/global";
import {
    getInitials,
    getOtherParticipant,
} from "../../lib/utils";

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
                    className="h-auto w-full max-w-xs object-contain"
                />
                <h2 className="mt-6 font-heading text-xl font-semibold text-primary">
                    Select a conversation
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
                    Choose a thread from the left panel to view your messages and reply directly.
                </p>
            </section>
        );
    }

    const other = getOtherParticipant(conversation, currentUserId);
    const lastMessage = conversation.lastMessage;
    const isMine = lastMessage?.senderId === currentUserId;
    const imageUrl = getOptimizedImageUrl(other.profilePic, {
        width: 100,
        height: 100,
        quality: "auto",
        format: "auto"
    })

    return (
        <section className="flex h-full min-w-0 flex-1 flex-col bg-background">
            {/* ---- Thread Header ---- */}
            <header className="flex items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                    <Button
                        onClick={onBack}
                        aria-label="Back to conversations"
                        variant="outline"
                        className="md:hidden"
                    >
                        <ArrowLeft className="size-4" />
                    </Button>

                    {other.profilePic ? (
                        <img
                            src={imageUrl}
                            alt={other.fullName}
                            className="size-10 shrink-0 rounded-full border border-border object-cover"
                        />
                    ) : (
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-semibold text-primary">
                            {getInitials(other.fullName)}
                        </div>
                    )}

                    <div className="min-w-0">
                        <h2 className="truncate font-heading text-sm font-semibold text-primary sm:text-base">
                            {other.fullName}
                        </h2>
                        <p className="text-xs text-text-secondary">
                            PrimeNest Member
                        </p>
                    </div>
                </div>

                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Favourite conversation"
                >
                    <Star className="size-4" />
                </Button>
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
            <div className="border-t border-border bg-card px-4 py-3 sm:px-6">
                <div className="mx-auto flex max-w-3xl items-end gap-2">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Attach file"
                        className="shrink-0 text-text-secondary"
                    >
                        <Paperclip className="size-4" />
                    </Button>

                    <Textarea
                        placeholder={`Message ${other.fullName}...`}
                        aria-label={`Message ${other.fullName}`}
                        rows={1}
                        className="max-h-32 min-h-10 flex-1 resize-none bg-section/60! py-2.5 text-sm"
                    />

                    <Button
                        type="button"
                        size="icon"
                        aria-label="Send message"
                        className="size-10 shrink-0 rounded-lg"
                    >
                        <Send className="size-4" />
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default ConversationThreadPanel;
