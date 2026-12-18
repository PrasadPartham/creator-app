
import { useEffect, useState } from "react";
import { Clock, Video, X } from "lucide-react";

function CallNotification() {
    const [status, setStatus] = useState("waiting");
    const [showNotification, setShowNotification] = useState(false);

    useEffect(() => {
        // Show upcoming call notification after 10 seconds
        const reminderTimer = setTimeout(() => {
            setStatus("upcoming");
            setShowNotification(true);
        }, 5000);

        return () => clearTimeout(reminderTimer);
    }, []);

    useEffect(() => {
        if (status !== "upcoming") return;

        // Simulate call starting 10 seconds after reminder appears
        const liveTimer = setTimeout(() => {
            setStatus("live");
            setShowNotification(true);
        }, 5000);

        return () => clearTimeout(liveTimer);
    }, [status]);

    const handleRemindLater = () => {
        setShowNotification(false);

        setTimeout(() => {
            if (status === "upcoming") {
                setShowNotification(true);
            }
        }, 5000);
    };

    const handleJoin = () => {
        setShowNotification(false);
        alert("Demo call with Kabir Singh is starting!");
    };

    if (!showNotification) return null;

    return (
        <div className="fixed right-5 top-5 z-[200] w-[340px] rounded-xl border border-gray-200 bg-white p-4 shadow-2xl">

            <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                    {status === "live" ? (
                        <span className="rounded-full bg-red-50 px-2 py-1 text-[9px] font-semibold text-red-600">
                            ● LIVE NOW
                        </span>
                    ) : (
                        <span className="text-[9px] font-medium text-gray-500">
                            STARTS IN 10 MIN
                        </span>
                    )}
                </div>

                <button
                    onClick={() => setShowNotification(false)}
                    className="text-gray-400 hover:text-black"
                >
                    <X size={15} />
                </button>
            </div>

            <div className="mt-3 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold">
                    K
                </div>

                <div>
                    <p className="text-[11px] font-semibold">
                        {status === "live"
                            ? "Kabir is waiting — your call has started"
                            : "Your call with Kabir is coming up"}
                    </p>

                    <p className="mt-1 text-[9px] text-gray-500">
                        Kabir Singh · Video · 30 min
                    </p>
                </div>
            </div>

            <div className="mt-4 flex gap-2">
                {status === "upcoming" ? (
                    <>
                        <button
                            onClick={handleRemindLater}
                            className="flex-1 rounded-md border border-gray-200 py-2 text-[9px] font-medium hover:bg-gray-50"
                        >
                            Remind me in 5 min
                        </button>

                        <button
                            onClick={handleJoin}
                            className="flex-1 rounded-md bg-[#171717] py-2 text-[9px] font-medium text-white hover:bg-gray-700"
                        >
                            Open lobby
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={() => setShowNotification(false)}
                            className="flex-1 rounded-md border border-gray-200 py-2 text-[9px] font-medium"
                        >
                            Dismiss
                        </button>

                        <button
                            onClick={handleJoin}
                            className="flex-1 rounded-md bg-red-500 py-2 text-[9px] font-medium text-white hover:bg-red-600"
                        >
                            Join now
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

export default CallNotification;
