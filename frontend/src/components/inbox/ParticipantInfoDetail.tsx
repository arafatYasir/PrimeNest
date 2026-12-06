import { cn } from "@/lib/utils";

const ParticipantInfoDetail = ({
    icon,
    label,
    value,
    placeholder,
    valueClassName = "",
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
    placeholder: string;
    valueClassName?: string;
}) => (
    <div className="flex items-start gap-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-section">
            {icon}
        </div>
        <div className="min-w-0 flex-1">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                {label}
            </p>
            {value ? (
                <p className={cn("text-sm font-medium text-text", valueClassName)}>
                    {value}
                </p>
            ) : (
                <p className="text-sm italic text-text-secondary">{placeholder}</p>
            )}
        </div>
    </div>
);

export default ParticipantInfoDetail;