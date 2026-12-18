import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
    CalendarDays,
    Video,
    Phone,
    Clock,
    ChevronRight,
    MoreHorizontal,
    ArrowUpRight,
    Users,
} from "lucide-react";

function BookingsPage() {
    const navigate = useNavigate();
    const [activeRequestTab, setActiveRequestTab] = useState("fans");
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [showDeclineModal, setShowDeclineModal] = useState(false);
    const [declineReason, setDeclineReason] = useState("I'm not available then");
    const [declineMessage, setDeclineMessage] = useState("");
    const [sendBookingLink, setSendBookingLink] = useState(true);
    const [declineNotice, setDeclineNotice] = useState("");
    const [showAcceptModal, setShowAcceptModal] = useState(false);
    const [showCancelAllModal, setShowCancelAllModal] = useState(false);
    const [cancelledCalls, setCancelledCalls] = useState([]);
    const [lastDeclinedRequest, setLastDeclinedRequest] = useState(null);
    const [undoSnapshot, setUndoSnapshot] = useState(null);

    const [sampleCalls, setSampleCalls] = useState(() => {
        const saved = localStorage.getItem("sampleCalls");

        return saved ? JSON.parse(saved) : [
            {
                day: "TODAY",
                date: "5",
                name: "Kabir Singh",
                time: "4:00 – 4:30 PM",
                type: "Video",
                price: "₹1,500",
            },
            {
                day: "WED",
                date: "7",
                name: "Ananya Rao",
                time: "6:00 – 6:15 PM",
                type: "Voice",
                price: "₹800",
            },
            {
                day: "SAT",
                date: "10",
                name: "Meera Iyer",
                time: "12:00 – 12:30 PM",
                type: "Video",
                price: "₹1,500",
            },
        ];
    });

    const [pendingRequests, setPendingRequests] = useState(() => {
        const saved = localStorage.getItem("pendingRequests");
        return saved ? JSON.parse(saved) : ["Priya Sharma", "Rohan Mehta"];
    });

    const [acceptedRequests, setAcceptedRequests] = useState(() => {
        const saved = localStorage.getItem("acceptedRequests");
        return saved ? JSON.parse(saved) : [];
    });

    const saveUndoSnapshot = () => {
        setUndoSnapshot({
            pendingRequests,
            acceptedRequests,
            sampleCalls,
            cancelledCalls,
        });
    };

    const handleDecline = () => {
        if (!selectedRequest) return;
        saveUndoSnapshot();
        setLastDeclinedRequest(selectedRequest);
        setPendingRequests((previous) =>
            previous.filter((name) => name !== selectedRequest.name)
        );
        setDeclineNotice(
            `Request declined · ${selectedRequest.name} is refunded ${selectedRequest.price}`
        );

        setTimeout(() => {
            setDeclineNotice("");
        }, 5000);

        setShowDeclineModal(false);
        setSelectedRequest(null);
        setDeclineMessage("");
        setDeclineReason("I'm not available then");
    };

    const handleUndo = () => {
        if (!undoSnapshot) return;

        setPendingRequests(undoSnapshot.pendingRequests);
        setAcceptedRequests(undoSnapshot.acceptedRequests);
        setSampleCalls(undoSnapshot.sampleCalls);
        setCancelledCalls(undoSnapshot.cancelledCalls);

        setUndoSnapshot(null);
        setDeclineNotice("");
    };

    const handleUndoDecline = () => {
        if (!lastDeclinedRequest) return;

        setPendingRequests((previous) => [
            ...previous,
            lastDeclinedRequest.name,
        ]);

        setDeclineNotice("");
        setLastDeclinedRequest(null);
    };

    const handleAccept = () => {
        if (!selectedRequest) return;
        saveUndoSnapshot();
        setAcceptedRequests((previous) => [
            ...previous,
            selectedRequest,
        ]);

        setPendingRequests((previous) =>
            previous.filter((name) => name !== selectedRequest.name)
        );

        setDeclineNotice(
            `Booking accepted · ${selectedRequest.name}`
        );

        setTimeout(() => {
            setDeclineNotice("");
        }, 5000);

        setShowAcceptModal(false);
        setSelectedRequest(null);
    };

    const handleCancelAll = () => {
    const previousState = {
        pendingRequests: [...pendingRequests],
        acceptedRequests: [...acceptedRequests],
        sampleCalls: [...sampleCalls],
        cancelledCalls: [...cancelledCalls],
    };

    setUndoSnapshot(previousState);

    setCancelledCalls((previous) => [
        ...previous,
        ...acceptedRequests,
        ...sampleCalls,
    ]);

    setAcceptedRequests([]);
    setSampleCalls([]);
    setShowCancelAllModal(false);

    setDeclineNotice("All upcoming calls have been cancelled.");

    setTimeout(() => {
        setDeclineNotice("");
    }, 5000);
};

    useEffect(() => {
        localStorage.setItem("pendingRequests", JSON.stringify(pendingRequests));
    }, [pendingRequests]);

    useEffect(() => {
        localStorage.setItem("acceptedRequests", JSON.stringify(acceptedRequests));
    }, [acceptedRequests]);

    useEffect(() => {
        localStorage.setItem("sampleCalls", JSON.stringify(sampleCalls));
    }, [sampleCalls]);

const handleResetAllData = () => {
    const confirmed = window.confirm(
        "Are you sure? This will clear all saved demo data and restore the default values."
    );

    if (!confirmed) return;

    localStorage.removeItem("creatorAvailability");
    localStorage.removeItem("pendingRequests");
    localStorage.removeItem("acceptedRequests");
    localStorage.removeItem("sampleCalls");

    window.location.reload();
};

    return (
        <div className="space-y-6">

            {/* Page header */}
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-semibold">Bookings</h1>
                    <p className="mt-1 text-[11px] text-gray-500">
                        Manage your 1:1 call requests from fans and brands, and your upcoming calls.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/dashboard/availability")}
                    className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-[10px] font-medium hover:bg-gray-50"
                >
                    <CalendarDays size={13} />
                    Manage availability & Pricing
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                    ["Total live streams", "1,000"],
                    ["Total video calls", "1,000"],
                    ["Total audio calls", "1,000"],
                    ["Total bookings", "1,000"],
                ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border border-gray-200 p-3">
                        <p className="text-[10px] text-gray-500">{label}</p>
                        <h3 className="mt-2 text-lg font-semibold">{value}</h3>
                        <p className="mt-2 text-[9px] text-green-600">
                            ↗ +12 from last week
                        </p>
                    </div>
                ))}
            </div>

            {/* Main dashboard */}
            <div className="grid items-start gap-5 lg:grid-cols-[1.65fr_0.85fr]">

                {/* Left column */}
                <div className="space-y-5">
                    {/* Request section */}
                    <section>

                        {/* Tabs and heading */}
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-[12px] font-semibold">
                                Needs your response
                                <span className="ml-2 text-gray-400">
                                    {pendingRequests.length}
                                </span>
                            </h2>

                            <p className="text-[9px] text-gray-400">
                                Unanswered requests expire after 48h
                            </p>
                        </div>

                        <div className="mb-4 flex gap-2">
                            <button
                                onClick={() => setActiveRequestTab("brands")}
                                className={`rounded-md px-4 py-2 text-[10px] font-medium ${activeRequestTab === "brands"
                                    ? "bg-[#171717] text-white"
                                    : "bg-gray-100 text-gray-500"
                                    }`}
                            >
                                Brands
                            </button>

                            <button
                                onClick={() => setActiveRequestTab("fans")}
                                className={`rounded-md px-4 py-2 text-[10px] font-medium ${activeRequestTab === "fans"
                                    ? "bg-[#171717] text-white"
                                    : "bg-gray-100 text-gray-500"
                                    }`}
                            >
                                Fans
                            </button>
                        </div>

                        {/* Fan requests */}
                        {activeRequestTab === "fans" ? (
                            <div className="space-y-3">

                                {/* Priya Sharma */}
                                {pendingRequests.includes("Priya Sharma") && (
                                    <div className="rounded-lg border border-gray-200 p-3">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-[10px] font-semibold">
                                                    P
                                                </div>

                                                <div>
                                                    <p className="text-[10px] font-semibold">
                                                        Priya Sharma
                                                    </p>
                                                    <p className="text-[9px] text-gray-400">
                                                        @priya.wellness · First-time booking
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="text-right">
                                                <p className="text-[11px] font-semibold">₹1,500</p>
                                                <span className="mt-1 inline-block rounded bg-orange-50 px-2 py-1 text-[8px] text-orange-600">
                                                    Respond in 22h
                                                </span>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center gap-2 text-[9px] text-gray-600">
                                            <Video size={12} />
                                            Video · 30 min
                                        </div>

                                        <p className="mt-2 text-[9px] text-gray-600">
                                            Thu, Oct 8 · 4:00 – 4:30 PM
                                        </p>

                                        <p className="mt-2 text-[9px] text-gray-400">
                                            1 other request for this time — the first one you accept gets the slot.
                                        </p>

                                        <div className="mt-4 flex items-center justify-between">
                                            <button
                                                onClick={() =>
                                                    setSelectedRequest({
                                                        name: "Priya Sharma",
                                                        username: "@priya.wellness",
                                                        initial: "P",
                                                        bookingInfo: "First-time booking",
                                                        type: "Video call",
                                                        duration: "30 min",
                                                        date: "Thu, Oct 8",
                                                        time: "4:00 – 4:30 PM IST",
                                                        price: "₹1,500",
                                                        message: "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
                                                    })
                                                }
                                                className="text-[9px] font-medium text-gray-600 hover:text-black"
                                            >
                                                View details →
                                            </button>

                                            <div className="flex gap-2">
                                                <button onClick={() => {
                                                    setSelectedRequest({
                                                        name: "Priya Sharma",
                                                        username: "@priya.wellness",
                                                        initial: "P",
                                                        bookingInfo: "First-time booking",
                                                        type: "Video",
                                                        duration: "30 min",
                                                        date: "Thu, Oct 8",
                                                        time: "4:00 – 4:30 PM",
                                                        price: "₹1,500",
                                                        message: " "
                                                    });
                                                    setShowDeclineModal(true);
                                                }}
                                                    className="rounded-md border border-gray-200 px-3 py-2 text-[9px] hover:bg-gray-50">
                                                    Decline
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setSelectedRequest({
                                                            name: "Priya Sharma",
                                                            username: "@priya.wellness",
                                                            initial: "P",
                                                            bookingInfo: "First-time booking",
                                                            type: "Video call",
                                                            duration: "30 min",
                                                            date: "Thu, Oct 8",
                                                            time: "4:00 – 4:30 PM IST",
                                                            price: "₹1,500",
                                                            message: "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
                                                        });
                                                        setShowAcceptModal(true);
                                                    }}
                                                    className="rounded-md bg-[#171717] px-3 py-2 text-[9px] font-medium text-white hover:bg-gray-700"
                                                >
                                                    Accept
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Rohan Mehta */}
                                {pendingRequests.includes("Rohan Mehta") && (
                                    <div className="rounded-lg border border-gray-200 p-3">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-[10px] font-semibold">
                                                    R
                                                </div>

                                                <div>
                                                    <p className="text-[10px] font-semibold">
                                                        Rohan Mehta
                                                    </p>
                                                    <p className="text-[9px] text-gray-400">
                                                        @rohan.fits · Booked 2 calls before
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="text-right">
                                                <p className="text-[11px] font-semibold">₹800</p>
                                                <span className="mt-1 inline-block rounded bg-orange-50 px-2 py-1 text-[8px] text-orange-600">
                                                    Respond in 40h
                                                </span>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center gap-2 text-[9px] text-gray-600">
                                            <Phone size={12} />
                                            Voice · 15 min
                                        </div>

                                        <p className="mt-2 text-[9px] text-gray-600">
                                            Fri, Oct 9 · 11:00 – 11:15 AM
                                        </p>

                                        <p className="mt-2 text-[9px] text-gray-400">
                                            Quick fitness Q&A. Following up on your last reel.
                                        </p>

                                        <div className="mt-4 flex items-center justify-between">
                                            <button
                                                onClick={() =>
                                                    setSelectedRequest({
                                                        name: "Rohan Mehta",
                                                        username: "@rohan.fits",
                                                        initial: "R",
                                                        bookingInfo: "Booked 2 calls before",
                                                        type: "Voice call",
                                                        duration: "15 min",
                                                        date: "Fri, Oct 9",
                                                        time: "11:00 – 11:15 AM IST",
                                                        price: "₹800",
                                                        message: "Quick fitness Q&A. Following up on your last reel.",
                                                    })
                                                }
                                                className="text-[9px] font-medium text-gray-600 hover:text-black"
                                            >
                                                View details →
                                            </button>

                                            <div className="flex gap-2">
                                                <button onClick={() => {
                                                    setSelectedRequest({
                                                        name: "Rohan Mehta",
                                                        username: "@rohan.fits",
                                                        initial: "R",
                                                        bookingInfo: "Booked 2 calls before",
                                                        type: "Voice",
                                                        duration: "15 min",
                                                        date: "Fri, Oct 9",
                                                        time: "11:00 – 11:15 AM",
                                                        price: "₹800",
                                                        message: "Quick fitness Q&A. Following up on your last reel."
                                                    });
                                                    setShowDeclineModal(true);
                                                }}
                                                    className="rounded-md border border-gray-200 px-3 py-2 text-[9px] hover:bg-gray-50">
                                                    Decline
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setSelectedRequest({
                                                            name: "Rohan Mehta",
                                                            username: "@rohan.fits",
                                                            initial: "R",
                                                            bookingInfo: "Booked 2 calls before",
                                                            type: "Voice call",
                                                            duration: "15 min",
                                                            date: "Fri, Oct 9",
                                                            time: "11:00 – 11:15 AM IST",
                                                            price: "₹800",
                                                            message: "Quick fitness Q&A. Following up on your last reel.",
                                                        });
                                                        setShowAcceptModal(true);
                                                    }}
                                                    className="rounded-md bg-[#171717] px-3 py-2 text-[9px] font-medium text-white hover:bg-gray-700"
                                                >
                                                    Accept
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                        ) : (
                            <div className="rounded-lg bg-gray-50 py-8 text-center">
                                <p className="text-[10px] text-gray-400">
                                    No pending brand requests.
                                </p>
                            </div>
                        )}
                    </section>


                    {/* Upcoming calls */}
                    <section className="rounded-xl border border-gray-200 p-4">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-[12px] font-semibold">
                                Upcoming calls
                            </h2>
                            <button className="text-[10px] text-gray-500 hover:text-black">
                                View all →
                            </button>
                        </div>

                        {[
                            ...acceptedRequests.map((request) => ({
                                day: request.date.split(",")[0].toUpperCase(),
                                date: request.date.match(/\d+/)?.[0] || "",
                                name: request.name,
                                time: request.time,
                                type: request.type,
                                duration: request.duration,
                                price: request.price,
                            })),
                            ...sampleCalls,
                        ].map((call) => (
                            <div
                                key={call.name}
                                className="flex items-center justify-between gap-3 border-t border-gray-100 py-3 first:border-t-0"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg bg-gray-100">
                                        <span className="text-[8px] text-gray-500">
                                            {call.day}
                                        </span>
                                        <span className="text-sm font-semibold">
                                            {call.date}
                                        </span>
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-[10px] font-semibold">
                                            {call.name}
                                        </p>
                                        <p className="mt-1 text-[9px] text-gray-500">
                                            {call.time} · {call.type} · {call.duration || "30 min"} · {call.price}
                                        </p>
                                    </div>
                                </div>

                                <button className="rounded-md border border-gray-200 px-3 py-2 text-[9px] hover:bg-gray-50">
                                    Details
                                </button>
                            </div>
                        ))}
                        {/* Cancel all upcoming calls button */}
                        {(acceptedRequests.length > 0 || true) && (
                            <button
                                onClick={() => setShowCancelAllModal(true)}
                                className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 text-[10px] font-medium text-white hover:bg-red-600"
                            >
                                Cancel all upcoming calls
                            </button>
                        )}
                    </section>
                </div>

                {/* Right column */}
                <div className="space-y-4">
                    {/* Booking summary cards */}
                    <div className="grid grid-cols-2 gap-2">

                        {/* Needs your response */}
                        <div className="rounded-xl border border-gray-200 p-3">
                            <p className="text-[9px] text-gray-500">
                                Needs your response
                            </p>
                            <h3 className="mt-2 text-xl font-semibold">
                                {pendingRequests.length.toString().padStart(2, "0")}
                            </h3>
                            <p className="mt-1 text-[8px] text-gray-400">
                                Pending requests
                            </p>
                        </div>

                        {/* Upcoming this week */}
                        <div className="rounded-xl border border-gray-200 p-3">
                            <p className="text-[9px] text-gray-500">
                                Upcoming this week
                            </p>
                            <h3 className="mt-2 text-xl font-semibold">
                                {(acceptedRequests.length + sampleCalls.length).toString().padStart(2, "0")}
                            </h3>
                            <p className="mt-1 text-[8px] text-gray-400">
                                Scheduled calls
                            </p>
                        </div>

                    </div>

                    {/* Earned from calls */}
                    <div className="rounded-xl border border-gray-200 p-3">
                        <p className="text-[9px] text-gray-500">
                            Earned from calls · Oct
                        </p>
                        <h3 className="mt-2 text-xl font-semibold">
                            ₹24,300
                        </h3>
                        <p className="mt-1 text-[8px] text-gray-400">
                            +12% from September
                        </p>
                    </div>

                    {/* Next call */}
                    <section className="rounded-xl bg-[#171719] p-4 text-white">
                        <div className="flex justify-between text-[9px] text-gray-400">
                            <span>Next call</span>
                            <span>In 2h 15m</span>
                        </div>

                        <div className="mt-4 flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-700">
                                K
                            </div>
                            <div>
                                <p className="text-[11px] font-semibold">
                                    Kabir Singh
                                </p>
                                <p className="mt-1 text-[9px] text-gray-400">
                                    Today · 4:00 PM · Video · 30 min
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 rounded-md bg-white text-black px-3 py-2 text-center text-[10px]">
                            Opens at 3:50 PM
                        </div>

                        <p className="mt-3 text-[9px] text-gray-400">
                            You can join 10 minutes before the call.
                        </p>
                    </section>

                    {/* AI agent activity */}
                    <section className="flex items-center justify-between rounded-xl border border-gray-200 p-4">
                        <div>
                            <p className="text-[10px] font-semibold">
                                Your AI agent spoke with 2 brands
                            </p>
                            <p className="mt-1 text-[9px] text-gray-500">
                                Zomato and Lenskart
                            </p>
                        </div>
                        <button className="text-[9px] font-medium">
                            View all →
                        </button>
                    </section>
                </div>
            </div>

            {/* Fan request details side panel */}
            {selectedRequest && (
                <div
                    className="fixed inset-0 z-[100] bg-black/30"
                    onClick={() => setSelectedRequest(null)}
                >
                    <aside
                        className="absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Panel header */}
                        <div className="flex items-center justify-between border-b border-gray-100 p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold">
                                    {selectedRequest.initial}
                                </div>

                                <div>
                                    <h2 className="text-[13px] font-semibold">
                                        {selectedRequest.name}
                                    </h2>
                                    <p className="text-[10px] text-gray-500">
                                        {selectedRequest.username}
                                    </p>
                                    <p className="mt-1 text-[9px] text-gray-400">
                                        {selectedRequest.bookingInfo}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => setSelectedRequest(null)}
                                className="text-lg text-gray-400 hover:text-black"
                                aria-label="Close details"
                            >
                                ×
                            </button>
                        </div>

                        {/* Panel details */}
                        <div className="flex-1 space-y-6 overflow-y-auto p-5">

                            {/* Call */}
                            <div>
                                <p className="text-[9px] text-gray-400">CALL</p>
                                <p className="mt-2 text-[11px] font-medium">
                                    {selectedRequest.type} · {selectedRequest.duration}
                                </p>
                            </div>

                            {/* Date and time */}
                            <div>
                                <p className="text-[9px] text-gray-400">WHEN</p>
                                <p className="mt-2 text-[11px] font-medium">
                                    {selectedRequest.date}
                                </p>
                                <p className="mt-1 text-[10px] text-gray-500">
                                    {selectedRequest.time}
                                </p>
                            </div>

                            {/* Payment */}
                            <div>
                                <p className="text-[9px] text-gray-400">PAYMENT</p>
                                <p className="mt-2 text-[12px] font-semibold">
                                    {selectedRequest.price} paid
                                </p>
                                <p className="mt-1 text-[9px] leading-4 text-gray-400">
                                    Held safely until you accept. Refunded to the fan automatically if you decline.
                                </p>
                            </div>

                            {/* Message */}
                            <div>
                                <p className="mb-2 text-[9px] text-gray-400">
                                    MESSAGE FROM {selectedRequest.name.toUpperCase()}
                                </p>

                                <div className="rounded-xl bg-gray-100 p-4">
                                    <p className="text-[10px] leading-5 text-gray-700">
                                        {selectedRequest.message}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Footer buttons */}
                        <div className="flex justify-end gap-2 border-t border-gray-100 p-5">
                            <button
                                onClick={() => setShowDeclineModal(true)}
                                className="rounded-lg border border-red-200 px-4 py-2.5 text-[10px] font-medium text-red-600 hover:bg-red-50"
                            >
                                Decline
                            </button>

                            <button
                                onClick={() => setShowAcceptModal(true)}
                                className="rounded-lg bg-[#171717] px-5 py-2.5 text-[10px] font-medium text-white hover:bg-gray-700"
                            >
                                Accept
                            </button>
                        </div>
                    </aside>
                </div>
            )}

            {/* Decline request modal */}
            {showDeclineModal && selectedRequest && (
                <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-[430px] rounded-xl bg-white p-5 shadow-2xl">

                        <div className="flex items-center justify-between">
                            <h2 className="text-[14px] font-semibold">
                                Decline {selectedRequest.name.split(" ")[0]}'s request?
                            </h2>

                            <button
                                onClick={() => setShowDeclineModal(false)}
                                className="text-gray-400 hover:text-black"
                            >
                                ×
                            </button>
                        </div>

                        {/* Reasons */}
                        <div className="mt-5">
                            <p className="mb-3 text-[10px] font-medium">Reason</p>

                            <div className="flex flex-wrap gap-2">
                                {[
                                    "I'm not available then",
                                    "Not something I offer",
                                    "Fully booked this week",
                                    "Other",
                                ].map((reason) => (
                                    <button
                                        key={reason}
                                        onClick={() => setDeclineReason(reason)}
                                        className={`rounded-full border px-3 py-2 text-[9px] ${declineReason === reason
                                            ? "border-[#171717] bg-[#171717] text-white"
                                            : "border-gray-200 text-gray-600 hover:bg-gray-50"
                                            }`}
                                    >
                                        {reason}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Optional message */}
                        <div className="mt-5">
                            <label className="text-[10px] font-medium">
                                Message for {selectedRequest.name.split(" ")[0]} (optional)
                            </label>

                            <textarea
                                value={declineMessage}
                                onChange={(e) => setDeclineMessage(e.target.value)}
                                maxLength={300}
                                placeholder="E.g. Sorry, I'm travelling that day — would love to chat another time!"
                                className="mt-2 h-24 w-full resize-none rounded-lg border border-gray-200 p-3 text-[10px] outline-none focus:border-gray-400"
                            />

                            <p className="text-right text-[9px] text-gray-400">
                                {declineMessage.length}/300
                            </p>
                        </div>

                        {/* Booking link checkbox */}
                        <label className="mt-4 flex cursor-pointer items-start gap-2">
                            <input
                                type="checkbox"
                                checked={sendBookingLink}
                                onChange={(e) => setSendBookingLink(e.target.checked)}
                                className="mt-0.5 accent-black"
                            />

                            <span>
                                <span className="block text-[10px] font-medium">
                                    Send my booking link so {selectedRequest.name.split(" ")[0]} can pick another time
                                </span>
                                <span className="mt-1 block text-[9px] text-gray-400">
                                    They'll see your open times for the next 30 days.
                                </span>
                            </span>
                        </label>

                        {/* Refund information */}
                        <div className="mt-4 rounded-lg bg-gray-50 p-3">
                            <p className="text-[10px] text-gray-600">
                                {selectedRequest.name.split(" ")[0]} gets their {selectedRequest.price} back automatically. That slot opens up for others.
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="mt-5 flex justify-end gap-2">
                            <button
                                onClick={() => setShowDeclineModal(false)}
                                className="rounded-lg border border-gray-200 px-4 py-2.5 text-[10px] hover:bg-gray-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDecline}
                                className="rounded-lg bg-red-500 px-4 py-2.5 text-[10px] font-medium text-white hover:bg-red-600"
                            >
                                Decline request
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* Cancel all upcoming calls modal */}
            {showCancelAllModal && (
                <div className="fixed inset-0 z-[125] flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-[400px] rounded-xl bg-white p-5 shadow-2xl">
                        <h2 className="text-[15px] font-semibold">
                            Cancel all upcoming calls?
                        </h2>

                        <p className="mt-2 text-[10px] leading-5 text-gray-500">
                            Are you sure you want to cancel all accepted upcoming bookings?
                            This action cannot be undone.
                        </p>

                        <div className="mt-5 flex justify-end gap-2">
                            <button
                                onClick={() => setShowCancelAllModal(false)}
                                className="rounded-lg border border-gray-200 px-4 py-2.5 text-[10px]"
                            >
                                Keep calls
                            </button>

                            <button
                                onClick={handleCancelAll}
                                className="rounded-lg bg-red-500 px-4 py-2.5 text-[10px] font-medium text-white hover:bg-red-600"
                            >
                                Confirm cancellation
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* Accept booking confirmation modal */}
            {showAcceptModal && selectedRequest && (
                <div className="fixed inset-0 z-[125] flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-[400px] rounded-xl bg-white p-5 shadow-2xl">

                        <h2 className="text-[15px] font-semibold">
                            Accept booking request?
                        </h2>

                        <p className="mt-1 text-[10px] text-gray-500">
                            You're confirming this call with {selectedRequest.name}.
                        </p>

                        <div className="mt-5 space-y-4 rounded-lg bg-gray-50 p-4">

                            <div>
                                <p className="text-[9px] text-gray-400">FAN</p>
                                <p className="mt-1 text-[11px] font-semibold">
                                    {selectedRequest.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-[9px] text-gray-400">CALL</p>
                                <p className="mt-1 text-[11px] font-medium">
                                    {selectedRequest.type} · {selectedRequest.duration}
                                </p>
                            </div>

                            <div>
                                <p className="text-[9px] text-gray-400">DATE & TIME</p>
                                <p className="mt-1 text-[11px] font-medium">
                                    {selectedRequest.date}
                                </p>
                                <p className="mt-1 text-[10px] text-gray-500">
                                    {selectedRequest.time}
                                </p>
                            </div>

                            <div>
                                <p className="text-[9px] text-gray-400">PAYMENT</p>
                                <p className="mt-1 text-[13px] font-semibold">
                                    {selectedRequest.price}
                                </p>
                            </div>
                        </div>

                        <p className="mt-4 text-[9px] leading-4 text-gray-500">
                            Once accepted, this booking will move to your upcoming calls.
                        </p>

                        <div className="mt-5 flex justify-end gap-2">
                            <button
                                onClick={() => setShowAcceptModal(false)}
                                className="rounded-lg border border-gray-200 px-4 py-2.5 text-[10px] hover:bg-gray-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleAccept}
                                className="rounded-lg bg-[#171717] px-4 py-2.5 text-[10px] font-medium text-white hover:bg-gray-700"
                            >
                                Confirm & accept
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {declineNotice && (
                <div className="fixed bottom-6 left-1/2 z-[130] -translate-x-1/2 rounded-lg bg-green-700 px-5 py-3 text-[10px] font-medium text-white shadow-xl">
                    ✓ {declineNotice}
                    <button
                        onClick={handleUndo}
                        className="ml-3 underline"
                    >
                        Undo
                    </button>
                </div>
            )}
            {/* Reset all data */}
<div className="mt-8 border-t border-gray-200 pt-6">
    <h2 className="text-sm font-semibold text-gray-800">
        Reset your dashboard data
    </h2>

    <p className="mt-2 max-w-2xl text-xs leading-5 text-gray-500">
        Want to start fresh? If you no longer need your saved demo data,
        you can reset everything using the button below. This will clear
        your saved availability, pricing, booking requests and upcoming
        calls, and restore the default values. This action cannot be undone.
    </p>

    <button
        onClick={handleResetAllData}
        className="mt-4 rounded-lg border border-red-300 px-4 py-2.5 text-xs font-medium text-red-600 hover:bg-red-50"
    >
        Reset all data
    </button>
</div>
        </div>
    );
}

export default BookingsPage;
