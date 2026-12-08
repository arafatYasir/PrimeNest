import { AlignLeft, Calendar, Phone } from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import { getOptimizedImageUrl, getInitials } from "@/lib/utils";
import type { ParticipantPreview } from "@/types/global";
import ParticipantInfoDetail from "./ParticipantInfoDetail";

interface ParticipantInfoSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    participant: ParticipantPreview;
}

const ParticipantInfoSheet = ({ open, onOpenChange, participant }: ParticipantInfoSheetProps) => {
    const avatarUrl = getOptimizedImageUrl(participant.profilePic, {
        width: 200,
        height: 200,
        quality: "auto",
        format: "auto",
    });

    const memberSince = participant.createdAt
        ? new Date(participant.createdAt).toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
        })
        : null;

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                side="right"
                className="w-full! data-[side=right]:sm:max-w-full! data-[side=right]:md:max-w-sm! p-0 z-999 bg-card"
            >
                <SheetHeader className="shrink-0 border-b border-border p-5 pr-12">
                    <SheetTitle className="text-base font-bold text-text">
                        Participant Details
                    </SheetTitle>
                    <SheetDescription>
                        Profile and contact details for <strong>{participant.fullName}</strong>.
                    </SheetDescription>
                </SheetHeader>

                <div className="flex shrink-0 flex-col items-center gap-2 p-5">
                    {participant.profilePic ? (
                        <img
                            src={avatarUrl}
                            alt={participant.fullName}
                            className="size-16 shrink-0 rounded-full border border-border bg-section object-cover sm:size-20"
                        />
                    ) : (
                        <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-xl font-semibold text-primary sm:size-20 sm:text-2xl">
                            {getInitials(participant.fullName)}
                        </div>
                    )}
                    <div className="flex flex-col items-center gap-0.5">
                        <p className="max-w-full truncate font-heading text-lg font-bold text-primary">
                            {participant.fullName}
                        </p>
                        <p className="max-w-full truncate text-xs text-text-secondary">{participant.email}</p>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    <ParticipantInfoDetail
                        icon={<Phone className="size-4 text-primary" />}
                        label="Phone"
                        value={participant.phone ?? ""}
                        placeholder="Not provided"
                    />
                    <ParticipantInfoDetail
                        icon={<AlignLeft className="size-4 text-primary" />}
                        label="About"
                        value={participant.bio ?? ""}
                        placeholder="No bio available"
                        valueClassName="whitespace-pre-wrap break-words"
                    />

                    {memberSince && (
                        <ParticipantInfoDetail
                            icon={<Calendar className="size-4 text-primary" />}
                            label="Member since"
                            value={memberSince}
                            placeholder=""
                        />
                    )}
                </div>
            </SheetContent>
        </Sheet>
    );
};

export default ParticipantInfoSheet;
