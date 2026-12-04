import { Skeleton } from "../ui/skeleton"

const ConversationSkeleton = () => {
    return (
        <div className="flex items-center gap-3 px-4 py-3.5">
            <Skeleton className="size-11 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-center justify-between gap-2">
                    <Skeleton className="h-3.5 w-28" />
                    <Skeleton className="h-3 w-10" />
                </div>
                <Skeleton className="h-3 w-4/5" />
            </div>
        </div>
    )
}

export default ConversationSkeleton