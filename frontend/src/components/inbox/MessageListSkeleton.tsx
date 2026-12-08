import { Skeleton } from "../ui/skeleton"

const MessageListSkeleton = ({ count = 6 }) => {
    return (
        <div
            role="status"
            aria-label="Loading messages"
            className="flex w-full flex-col gap-4"
        >
            {Array.from({ length: count }).map((_, idx) => (
                <div
                    key={idx}
                    className={
                        (idx + 1) % 2 === 0 ? "flex flex-col items-end" : "flex flex-col items-start"
                    }
                >
                    <Skeleton className={`h-12 rounded-2xl w-2/5 md:w-2/5 lg:w-1/5`} />
                    <Skeleton className="mt-1.5 h-2 w-10 rounded-full" />
                </div>
            ))}
        </div>
    )
}

export default MessageListSkeleton