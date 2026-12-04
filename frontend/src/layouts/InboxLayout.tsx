import { useAuthStore } from "@/stores/useAuthStore";
import { Loader2 } from "lucide-react";
import { Navigate, Outlet } from "react-router";

const InboxLayout = () => {
    // Authentication Checking
    const user = useAuthStore((state) => state.user);
    const isLoading = useAuthStore((state) => state.isLoading);

    if (isLoading) {
        return (
            <div
                className="flex min-h-screen w-full items-center justify-center bg-background"
                role="status"
                aria-label="Loading application"
            >
                <div className="flex items-center gap-2">
                    {/* Spinner */}
                    <Loader2 className="animate-spin text-secondary size-6" strokeWidth={2} />

                    {/* Brand text */}
                    <span className="font-heading font-semibold tracking-widest uppercase text-text-secondary">
                        Loading...
                    </span>
                </div>
            </div>
        );
    }

    return (
        user ? (
            <main className="h-dvh w-full overflow-hidden bg-background">
                <Outlet />
            </main>
        ) : <Navigate to="/" />
    )
}

export default InboxLayout