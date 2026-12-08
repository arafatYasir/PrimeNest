import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
    getOptimizedImageUrl,
    getOtherParticipant,
} from "@/lib/utils";
import type { ConversationType } from "@/types/global";
import ConversationThreadHeader from "./ConversationThreadHeader";
import ConversationComposer from "./ConversationComposer";
import ConversationMessages from "./ConversationMessages";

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
                    className="mt-8"
                    size="lg"
                    variant="secondary"
                    render={<Link to="/properties" />}
                >
                    Explore Properties
                </Button>
            </section>
        );
    }

    const other = getOtherParticipant(conversation, currentUserId);
    const otherImageUrl = getOptimizedImageUrl(other.profilePic, {
        width: 100,
        height: 100,
        quality: "auto",
        format: "auto"
    });

    return (
        <section className="flex h-full min-w-0 flex-1 flex-col bg-background">
            {/* ---- Thread Header ---- */}
            <ConversationThreadHeader
                onBack={onBack}
                otherParticipant={other}
                otherImageUrl={otherImageUrl}
            />

            {/* ---- Messages Area ---- */}
            <ConversationMessages
                otherImageUrl={otherImageUrl}
                currentUserId={currentUserId}
                other={other}
                conversation={conversation}
            />

            {/* ---- Composer Bar ---- */}
            <ConversationComposer conversation={conversation} currentUserId={currentUserId} />
        </section>
    );
};

export default ConversationThreadPanel;