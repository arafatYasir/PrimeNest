import { Clock, FileText } from "lucide-react";
import { cn, formatFileSize, formatRelativeTime } from "@/lib/utils";
import type { Message as MessageData } from "@/types/global";

interface MessageProps {
    message: MessageData;
    isMine: boolean;
}

const Message = ({ message, isMine }: MessageProps) => {
    const hasText = Boolean(message.text);
    const hasMedia = Boolean(message.mediaContent);
    const fileSize = formatFileSize(message.fileSize);
    const isSending = message._id.startsWith("temp-");

    const fileChip = (
        <span className="flex min-w-0 flex-1 items-center gap-3">
            <span
                className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                    isMine ? "bg-primary-foreground/15" : "bg-section"
                )}
            >
                <FileText className="h-4 w-4" aria-hidden />
            </span>
            <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-medium">{message.fileName ?? "Attachment"}</span>
                {fileSize && (
                    <span className="text-xs opacity-70">{fileSize}</span>
                )}
            </span>
        </span>
    );

    return (
        <div className={cn("flex flex-col", isMine ? "items-end" : "items-start")}>
            <div
                className={cn(
                    "max-w-[80%] overflow-hidden rounded-2xl shadow-sm sm:max-w-[70%] md:max-w-[50%]",
                    isMine
                        ? "rounded-br-xs bg-secondary text-white"
                        : "rounded-bl-xs bg-card text-text"
                )}
            >
                {/* ---- Media: image ---- */}
                {message.mediaType === "image" && hasMedia && (
                    <img
                        src={message.mediaContent}
                        alt={message.fileName ?? "Image message"}
                        loading="lazy"
                        className="max-h-64 w-full object-cover"
                    />
                )}

                {/* ---- Media: video ---- */}
                {message.mediaType === "video" && hasMedia && (
                    <video
                        src={message.mediaContent}
                        controls
                        playsInline
                        className="max-h-64 w-full"
                    >
                        {message.fileName ?? "Video message"}
                    </video>
                )}

                {/* ---- Media: file attachment chip ---- */}
                {message.mediaType === "file" &&
                    (message.mediaContent ? (
                        <a
                            href={message.mediaContent}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={message.fileName ? `Download ${message.fileName}` : "Download attachment"}
                            className={cn(
                                "flex w-full items-center gap-3 px-4 py-3 transition-colors",
                                isMine ? "hover:bg-primary-foreground/10" : "hover:bg-section/70"
                            )}
                        >
                            {fileChip}
                        </a>
                    ) : (
                        <div className="flex w-full items-center gap-3 px-4 py-3">
                            {fileChip}
                        </div>
                    ))}

                {/* ---- Caption text ---- */}
                {hasText && (
                    <p className="whitespace-pre-wrap break-words px-4 py-2.5 text-sm leading-relaxed">
                        {message.text}
                    </p>
                )}

                {/* ---- Fallback: empty payload ---- */}
                {!hasText && !message.mediaType && (
                    <p className="px-4 py-2.5 text-sm italic opacity-70">
                        No content
                    </p>
                )}
            </div>

            <span className="mt-1 flex items-center gap-1 px-1 text-[11px] text-text-secondary">
                {isSending ? (
                    <>
                        <Clock className="size-3" aria-hidden />
                        Sending…
                    </>
                ) : (
                    formatRelativeTime(message.createdAt)
                )}
            </span>
        </div>
    );
};

export default Message;