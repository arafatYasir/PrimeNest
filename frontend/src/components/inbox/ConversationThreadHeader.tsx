import { useState } from "react";
import { ArrowLeft, Info } from "lucide-react";
import { Button } from "../ui/button"
import { getInitials } from "@/lib/utils";
import ParticipantInfoSheet from "./ParticipantInfoSheet";
import type { ParticipantPreview } from "@/types/global";

interface ConversationThreadHeaderProps {
    onBack: () => void;
    otherParticipant: ParticipantPreview;
    otherImageUrl: string;
}

const ConversationThreadHeader = ({ onBack, otherParticipant: other, otherImageUrl }: ConversationThreadHeaderProps) => {
    const [isInfoOpen, setIsInfoOpen] = useState(false);

    return (
        <div className="z-10 flex flex-col border-b bg-card">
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
                <Button
                    variant="ghost"
                    size="icon-lg"
                    className="size-10 rounded-full"
                    aria-label="Info"
                    onClick={() => setIsInfoOpen(true)}
                >
                    <Info className="size-5" />
                </Button>
            </div>
            
            <ParticipantInfoSheet
                open={isInfoOpen}
                onOpenChange={setIsInfoOpen}
                participant={other}
            />
        </div>
    )
}

export default ConversationThreadHeader