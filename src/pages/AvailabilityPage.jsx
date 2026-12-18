import { useState, useEffect, useRef } from "react";
import {
    ArrowLeft,
    Plus,
    Trash2,
    X,
    ShieldCheck,
    Check,
    ChevronLeft,
    ChevronRight,
    CalendarDays,
} from "lucide-react";

const defaultSchedule = [
    {
        day: "Monday",
        enabled: true,
        slots: [
            { start: "10:00", end: "13:00" },
            { start: "15:00", end: "18:00" },
        ],
    },
    {
        day: "Tuesday",
        enabled: true,
        slots: [
            { start: "10:00", end: "13:00" },
            { start: "14:00", end: "18:00" },
        ],
    },
    {
        day: "Wednesday",
        enabled: true,
        slots: [{ start: "10:00", end: "14:00" }],
    },
    {
        day: "Thursday",
        enabled: true,
        slots: [{ start: "11:00", end: "13:00" }],
    },
    {
        day: "Friday",
        enabled: true,
        slots: [{ start: "10:00", end: "16:00" }],
    },
    {
        day: "Saturday",
        enabled: true,
        slots: [{ start: "11:00", end: "14:00" }],
    },
    {
        day: "Sunday",
        enabled: false,
        slots: [],
    },
];

const defaultRules = {
    breakTime: "15",
    notice: "24",
    bookAhead: "30",
};

function AvailabilityPage({ onBack }) {
    const [schedule, setSchedule] = useState(defaultSchedule);
    const [timezone, setTimezone] = useState("Asia/Kolkata");
    const [selectedDate, setSelectedDate] = useState("");
    const [unavailableDates, setUnavailableDates] = useState([]);
    const [rules, setRules] = useState(defaultRules);
    const [saved, setSaved] = useState(false);
    const [showUnsavedModal, setShowUnsavedModal] = useState(false);
    const [validationError, setValidationError] = useState(false);
    const [copyPopoverDay, setCopyPopoverDay] = useState(null);
    const [copyTargets, setCopyTargets] = useState([]);
    const [isUnavailableModalOpen, setIsUnavailableModalOpen] =
        useState(false);
    const [calendarMonth, setCalendarMonth] = useState(
        new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    );
    const [modalSelectedDates, setModalSelectedDates] = useState([]);
    const [unavailableNote, setUnavailableNote] = useState("");
    const [activeTab, setActiveTab] = useState("availability");
    const [callPrice, setCallPrice] = useState("1500");
    const [pendingTab, setPendingTab] = useState(null);

    const savedSnapshot = useRef(
        JSON.stringify({
            schedule: defaultSchedule,
            timezone: "Asia/Kolkata",
            unavailableDates: [],
            rules: defaultRules,
            callPrice: "1500",
        })
    );


    // Load previously saved settings
    useEffect(() => {
        try {
            const stored = localStorage.getItem("creatorAvailability");

            if (stored) {
                const data = JSON.parse(stored);
                savedSnapshot.current = JSON.stringify({
                    schedule: data.schedule ?? defaultSchedule,
                    timezone: data.timezone ?? "Asia/Kolkata",
                    unavailableDates: data.unavailableDates ?? [],
                    rules: data.rules ?? defaultRules,
                    callPrice: String(data.callPrice ?? "1500"),
                });

                if (data.schedule) setSchedule(data.schedule);
                if (data.timezone) setTimezone(data.timezone);
                if (data.unavailableDates) {
                    setUnavailableDates(data.unavailableDates);
                }
                if (data.rules) setRules(data.rules);
                if (data.callPrice !== undefined) {
                    setCallPrice(String(data.callPrice));
                }
            }
        } catch (error) {
            console.error("Could not load availability settings:", error);
        }
    }, []);

    // Update weekly availability
    const updateDay = (index, changes) => {
        setSchedule((previous) =>
            previous.map((day, i) =>
                i === index ? { ...day, ...changes } : day
            )
        );
        setSaved(false);
    };

    // Update individual time slot
    const updateSlot = (dayIndex, slotIndex, field, value) => {
        setSchedule((previous) =>
            previous.map((day, i) =>
                i === dayIndex
                    ? {
                        ...day,
                        slots: day.slots.map((slot, j) =>
                            j === slotIndex
                                ? { ...slot, [field]: value }
                                : slot
                        ),
                    }
                    : day
            )
        );
        setSaved(false);
        setValidationError(false);
    };

    // Add a time slot

    const addSlot = (index) => {
        updateDay(index, {
            enabled: true,
            slots: [
                ...schedule[index].slots,
                { start: "", end: "" },
            ],
        });
    };

    // Remove a time slot
    const removeSlot = (dayIndex, slotIndex) => {
        updateDay(dayIndex, {
            slots: schedule[dayIndex].slots.filter(
                (_, i) => i !== slotIndex
            ),
        });
    };

    // Copy one day's hours to all other days
    const copyDay = (index) => {
        const source = schedule[index];

        setSchedule((previous) =>
            previous.map((day, i) =>
                i === index
                    ? day
                    : {
                        ...day,
                        enabled: source.enabled,
                        slots: source.slots.map((slot) => ({ ...slot })),
                    }
            )
        );

        setSaved(false);
    };

    // Add unavailable date
    const addUnavailableDate = () => {
        if (!selectedDate || unavailableDates.includes(selectedDate)) {
            return;
        }

        setUnavailableDates((previous) =>
            [...previous, selectedDate].sort()
        );

        setSelectedDate("");
        setSaved(false);
    };

    // Remove unavailable date
    const removeUnavailableDate = (date) => {
        setUnavailableDates((previous) =>
            previous.filter((item) => item !== date)
        );

        setSaved(false);
    };

    // Update booking rules
    const updateRule = (field, value) => {
        setRules((previous) => ({
            ...previous,
            [field]: value,
        }));

        setSaved(false);
    };

    // Reset recommended booking rules
    const resetRules = () => {
        setRules(defaultRules);
        setSaved(false);
    };

    // Save all settings

    const saveChanges = () => {
        const hasInvalidSlots = schedule.some((day) => {
            if (!day.enabled) return false;

            const slots = day.slots;

            // Check individual slot times
            const hasInvalidTime = slots.some(
                (slot) =>
                    !slot.start ||
                    !slot.end ||
                    slot.start >= slot.end
            );

            if (hasInvalidTime) return true;

            // Sort slots by start time
            const sortedSlots = [...slots].sort(
                (a, b) => a.start.localeCompare(b.start)
            );

            // Check overlapping slots
            for (let i = 1; i < sortedSlots.length; i++) {
                if (sortedSlots[i].start < sortedSlots[i - 1].end) {
                    return true;
                }
            }

            return false;
        });

        if (hasInvalidSlots) {
            setValidationError(true);
            setSaved(false);
            return;
        }

        setValidationError(false);

        localStorage.setItem(
            "creatorAvailability",
            JSON.stringify({
                schedule,
                timezone,
                unavailableDates,
                rules,
                callPrice,
            })
        );
        savedSnapshot.current = JSON.stringify({
            schedule,
            timezone,
            unavailableDates,
            rules,
            callPrice: String(callPrice),
        });

        setSaved(true);
        return true;
    };

    const handleBack = () => {
        if (hasUnsavedChanges) {
            setShowUnsavedModal(true);
        } else {
            onBack();
        }
    };
    const handleTabChange = (tab) => {
        if (tab === activeTab) return;

        if (hasUnsavedChanges) {
            setPendingTab(tab);
            setShowUnsavedModal(true);
        } else {
            setActiveTab(tab);
        }
    };

    const handleDiscard = () => {
        setShowUnsavedModal(false);

        if (pendingTab) {
            setActiveTab(pendingTab);
            setPendingTab(null);
        } else {
            onBack();
        }
    };

    const handleSaveAndLeave = () => {
        const success = saveChanges();

        if (success) {
            setShowUnsavedModal(false);

            if (pendingTab) {
                setActiveTab(pendingTab);
                setPendingTab(null);
            } else {
                onBack();
            }
        }
    };

    // Hide success toast
    useEffect(() => {
        if (!saved) return;

        const timer = setTimeout(() => {
            setSaved(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [saved]);

    const today = new Date().toLocaleDateString("en-CA");

    const formatDate = (date) =>
        new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
        });

    const hoursMatch = (first, second) => {
        return (
            first.enabled === second.enabled &&
            JSON.stringify(first.slots) === JSON.stringify(second.slots)
        );
    };

    const applyCopyHours = () => {
        if (copyPopoverDay === null || copyTargets.length === 0) return;

        const source = schedule[copyPopoverDay];

        setSchedule((previous) =>
            previous.map((day, index) =>
                copyTargets.includes(index)
                    ? {
                        ...day,
                        enabled: source.enabled,
                        slots: source.slots.map((slot) => ({ ...slot })),
                    }
                    : day
            )
        );

        setCopyPopoverDay(null);
        setCopyTargets([]);
        setSaved(false);
        setValidationError(false);
    };


    const changeCalendarMonth = (amount) => {
        setCalendarMonth((previous) =>
            new Date(
                previous.getFullYear(),
                previous.getMonth() + amount,
                1
            )
        );
    };

    const toggleModalDate = (date) => {
        setModalSelectedDates((previous) =>
            previous.includes(date)
                ? previous.filter((item) => item !== date)
                : [...previous, date].sort()
        );
    };

    const confirmUnavailableDates = () => {
        if (modalSelectedDates.length === 0) return;

        setUnavailableDates((previous) =>
            [...new Set([...previous, ...modalSelectedDates])].sort()
        );

        setSelectedDate("");
        setModalSelectedDates([]);
        setUnavailableNote("");
        setIsUnavailableModalOpen(false);
        setSaved(false);
    };


    const calendarYear = calendarMonth.getFullYear();
    const calendarMonthIndex = calendarMonth.getMonth();

    const firstDay =
        (new Date(
            calendarYear,
            calendarMonthIndex,
            1
        ).getDay() + 6) % 7;

    const daysInMonth = new Date(
        calendarYear,
        calendarMonthIndex + 1,
        0
    ).getDate();

    const calendarCells = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];

    const monthLabel = calendarMonth.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
    });

    const getUnavailableDateRanges = (dates) => {
        const sorted = [...dates].sort();

        const ranges = [];

        sorted.forEach((date) => {
            const current = new Date(date + "T00:00:00");
            const lastRange = ranges[ranges.length - 1];

            if (!lastRange) {
                ranges.push({ start: date, end: date });
                return;
            }

            const lastDate = new Date(lastRange.end + "T00:00:00");
            lastDate.setDate(lastDate.getDate() + 1);

            if (current.getTime() === lastDate.getTime()) {
                lastRange.end = date;
            } else {
                ranges.push({ start: date, end: date });
            }
        });

        return ranges;
    };

    const formatDateRange = (start, end) => {
        const options = { day: "numeric", month: "short" };

        const startDate = new Date(start + "T00:00:00");
        const endDate = new Date(end + "T00:00:00");

        if (start === end) {
            return startDate.toLocaleDateString("en-IN", options);
        }

        if (
            startDate.getMonth() === endDate.getMonth() &&
            startDate.getFullYear() === endDate.getFullYear()
        ) {
            return `${startDate.getDate()}–${endDate.getDate()} ${endDate.toLocaleDateString("en-IN", { month: "short" })}`;
        }

        return `${startDate.toLocaleDateString("en-IN", options)} – ${endDate.toLocaleDateString("en-IN", options)}`;
    };

    const sortedModalDates = [...modalSelectedDates].sort();

    const firstSelectedDate = sortedModalDates[0];
    const lastSelectedDate =
        sortedModalDates[sortedModalDates.length - 1];

    const selectedDateSummary =
        sortedModalDates.length > 0
            ? `${new Date(firstSelectedDate + "T00:00:00").toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
            })} – ${new Date(lastSelectedDate + "T00:00:00").toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
            })} · ${sortedModalDates.length} ${sortedModalDates.length === 1 ? "day" : "days"
            } unavailable`
            : "Select your unavailable dates";

    const hasUnsavedChanges =
        JSON.stringify({
            schedule,
            timezone,
            unavailableDates,
            rules,
            callPrice: String(callPrice),
        }) !== savedSnapshot.current;

    return (
        <div className="min-h-screen bg-white px-4 py-6 md:px-6">
            <div className="mx-auto max-w-[1200px]">

                {/* Toast notification */}
                {saved && (
                    <div className="fixed bottom-5 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-lg bg-green-700 px-4 py-3 text-white shadow-lg">
                        <Check size={14} />
                        <span className="text-[10px] font-medium">
                            Availability saved · Your booked calls stay as they are
                        </span>
                    </div>
                )}

                {/* Header */}
                <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <button
                            onClick={handleBack}
                            className="mb-5 flex items-center gap-2 text-[11px] text-gray-500 hover:text-black"
                        >
                            <ArrowLeft size={14} />
                            Bookings
                        </button>

                        <h1 className="text-2xl font-semibold tracking-tight">
                            Availability
                        </h1>

                        <p className="mt-1 text-[11px] text-gray-500">
                            Set when people can book you, and what your calls cost.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <select
                            value={timezone}
                            onChange={(e) => {
                                setTimezone(e.target.value);
                                setSaved(false);
                            }}
                            className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-[10px] outline-none"
                        >
                            <option value="Asia/Kolkata">
                                🌐 Asia/Kolkata (IST)
                            </option>
                            <option value="America/New_York">
                                America/New_York (ET)
                            </option>
                            <option value="America/Los_Angeles">
                                America/Los_Angeles (PT)
                            </option>
                            <option value="Europe/London">
                                Europe/London
                            </option>
                        </select>

                        <button
                            onClick={saveChanges}
                            className="h-9 rounded-lg bg-[#171717] px-4 text-[10px] font-medium text-white hover:bg-gray-700"
                        >
                            Save availability
                        </button>
                    </div>
                </div>
                {/* Availability and Pricing tabs */}
                <div className="mb-5 flex gap-5 border-b border-gray-200">
                    <button
                        onClick={() => handleTabChange("availability")}
                        className={`border-b-2 px-1 pb-3 text-[11px] font-medium ${activeTab === "availability"
                            ? "border-black text-black"
                            : "border-transparent text-gray-400"
                            }`}
                    >
                        Availability
                    </button>

                    <button
                        onClick={() => handleTabChange("pricing")}
                        className={`border-b-2 px-1 pb-3 text-[11px] font-medium ${activeTab === "pricing"
                            ? "border-black text-black"
                            : "border-transparent text-gray-400"
                            }`}
                    >
                        Pricing
                    </button>
                </div>

                {/* Main two-column layout */}
                {activeTab === "availability" ? (
                    <>
                        {/* Main two-column layout */}
                        <div className="grid items-start gap-4 lg:grid-cols-[1.65fr_0.85fr]">

                            {/* Weekly hours */}
                            <section className="rounded-xl border border-gray-200 bg-white p-4 md:p-5">
                                <div className="mb-5">
                                    <h2 className="text-[13px] font-semibold">
                                        Weekly hours
                                    </h2>
                                    <p className="mt-1 text-[10px] leading-4 text-gray-500">
                                        Set when you're free. Fans and brands book from these
                                        hours — you approve every request. Brand calls follow
                                        your AI agent's hours while it's on.
                                    </p>
                                </div>

                                <div className="space-y-0">
                                    {schedule.map((day, dayIndex) => (
                                        <div
                                            key={day.day}
                                            className="grid grid-cols-[105px_1fr_42px] items-start gap-2 border-b border-gray-100 py-3 last:border-0 sm:grid-cols-[100px_1fr_45px]"
                                        >
                                            {/* Day checkbox */}
                                            <label className="flex cursor-pointer items-center gap-2 pt-1">
                                                <input
                                                    type="checkbox"
                                                    checked={day.enabled}
                                                    onChange={() =>
                                                        updateDay(dayIndex, {
                                                            enabled: !day.enabled,
                                                        })
                                                    }
                                                    className="h-3.5 w-3.5 accent-[#171717]"
                                                />

                                                <span
                                                    className={`text-[10px] font-semibold ${day.enabled ? "text-gray-800" : "text-gray-400"
                                                        }`}
                                                >
                                                    {day.day}
                                                </span>
                                            </label>

                                            {/* Time slots */}
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                {day.enabled ? (
                                                    <>
                                                        {day.slots.map((slot, slotIndex) => (
                                                            <div
                                                                key={slotIndex}
                                                                className="flex h-8 items-center gap-1 rounded-md border border-gray-200 bg-white px-2"
                                                            >
                                                                <input
                                                                    type="time"
                                                                    value={slot.start}
                                                                    onChange={(e) =>
                                                                        updateSlot(
                                                                            dayIndex,
                                                                            slotIndex,
                                                                            "start",
                                                                            e.target.value
                                                                        )
                                                                    }
                                                                    className="w-[76px] text-[9px] outline-none"
                                                                    aria-label={`${day.day} start time`}
                                                                />

                                                                <span className="text-gray-300">–</span>

                                                                <input
                                                                    type="time"
                                                                    value={slot.end}
                                                                    onChange={(e) =>
                                                                        updateSlot(
                                                                            dayIndex,
                                                                            slotIndex,
                                                                            "end",
                                                                            e.target.value
                                                                        )
                                                                    }
                                                                    className="w-[76px] text-[9px] outline-none"
                                                                    aria-label={`${day.day} end time`}
                                                                />

                                                                <button
                                                                    onClick={() =>
                                                                        removeSlot(dayIndex, slotIndex)
                                                                    }
                                                                    className="ml-1 text-gray-300 hover:text-red-500"
                                                                    aria-label="Remove time slot"
                                                                >
                                                                    <X size={11} />
                                                                </button>
                                                            </div>
                                                        ))}

                                                        <button
                                                            onClick={() => addSlot(dayIndex)}
                                                            className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 text-gray-600 hover:bg-gray-50"
                                                            aria-label={`Add hours for ${day.day}`}
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <span className="pt-2 text-[10px] text-gray-400">
                                                        Unavailable
                                                    </span>
                                                )}
                                            </div>

                                            {/* Copy day */}

                                            <div className="relative flex justify-end">
                                                <button
                                                    onClick={() => {
                                                        setCopyPopoverDay(
                                                            copyPopoverDay === dayIndex ? null : dayIndex
                                                        );
                                                        setCopyTargets([]);
                                                    }}
                                                    className="pt-2 text-right text-[9px] text-gray-400 hover:text-black"
                                                >
                                                    Copy
                                                </button>

                                                {copyPopoverDay === dayIndex && (
                                                    <div className="absolute right-0 top-8 z-50 w-56 rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
                                                        <h3 className="text-xs font-semibold">
                                                            Copy {day.day}'s hours to
                                                        </h3>

                                                        <div className="mt-3 max-h-52 space-y-3 overflow-y-auto">
                                                            {schedule.map((targetDay, targetIndex) => {
                                                                if (targetIndex === dayIndex) return null;

                                                                const alreadyMatches = hoursMatch(day, targetDay);

                                                                return (
                                                                    <label
                                                                        key={targetDay.day}
                                                                        className="flex cursor-pointer items-center justify-between gap-2"
                                                                    >
                                                                        <span className="flex items-center gap-2">
                                                                            <input
                                                                                type="checkbox"
                                                                                checked={copyTargets.includes(targetIndex)}
                                                                                onChange={(e) => {
                                                                                    setCopyTargets((previous) =>
                                                                                        e.target.checked
                                                                                            ? [...previous, targetIndex]
                                                                                            : previous.filter(
                                                                                                (index) => index !== targetIndex
                                                                                            )
                                                                                    );
                                                                                }}
                                                                                className="h-3.5 w-3.5 accent-black"
                                                                            />

                                                                            <span className="text-[10px]">
                                                                                {targetDay.day}
                                                                            </span>
                                                                        </span>

                                                                        {alreadyMatches && (
                                                                            <span className="text-[8px] text-green-600">
                                                                                Already matches
                                                                            </span>
                                                                        )}
                                                                    </label>
                                                                );
                                                            })}
                                                        </div>

                                                        <div className="mt-4 flex justify-end gap-2 border-t border-gray-100 pt-3">
                                                            <button
                                                                onClick={() => {
                                                                    setCopyPopoverDay(null);
                                                                    setCopyTargets([]);
                                                                }}
                                                                className="rounded-md px-2 py-2 text-[9px] text-gray-500 hover:bg-gray-50"
                                                            >
                                                                Cancel
                                                            </button>

                                                            <button
                                                                onClick={applyCopyHours}
                                                                disabled={copyTargets.length === 0}
                                                                className="rounded-md bg-[#171717] px-3 py-2 text-[9px] font-medium text-white disabled:opacity-40"
                                                            >
                                                                Copy hours
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                        </div>
                                    ))}
                                </div>

                                {/* Booking information */}
                                <div className="mt-4 flex gap-2 rounded-lg bg-[#f6f7f9] p-3">
                                    {validationError && (
                                        <p className="mb-3 rounded-lg bg-red-50 p-3 text-[10px] font-medium text-red-600">
                                            Please check your time slots. Make sure end times are later than start times and slots do not overlap.
                                        </p>
                                    )}
                                    <ShieldCheck
                                        size={14}
                                        className="mt-0.5 shrink-0 text-gray-500"
                                    />

                                    <p className="text-[9px] leading-4 text-gray-500">
                                        Changes to your hours only apply to new bookings —
                                        calls already booked won't change. Every request needs
                                        your approval, and unanswered requests expire after
                                        48h or 2h before the call.
                                    </p>
                                </div>
                            </section>

                            {/* Right column */}
                            <div className="space-y-4">

                                {/* Unavailable days */}
                                <section className="rounded-xl border border-gray-200 bg-white p-4">
                                    <h2 className="text-[13px] font-semibold">
                                        Unavailable days
                                    </h2>

                                    <p className="mt-1 text-[10px] leading-4 text-gray-500">
                                        No one can book you on these days. If your AI agent
                                        is on, it still takes brand calls.
                                    </p>

                                    <div className="mt-4 space-y-2">

                                        {getUnavailableDateRanges(unavailableDates).map((range) => {
                                            const rangeDates = unavailableDates.filter(
                                                (date) => date >= range.start && date <= range.end
                                            );

                                            return (
                                                <div
                                                    key={range.start}
                                                    className="flex items-center justify-between rounded-lg bg-[#f6f7f9] px-3 py-3"
                                                >
                                                    <div>
                                                        <p className="text-[8px] font-medium uppercase text-gray-400">
                                                            {new Date(
                                                                range.start + "T00:00:00"
                                                            ).toLocaleDateString("en-IN", {
                                                                month: "short",
                                                            })}
                                                        </p>

                                                        <p className="text-[11px] font-semibold">
                                                            {formatDateRange(range.start, range.end)}
                                                            <span className="ml-2 font-normal text-gray-500">
                                                                Unavailable all day
                                                            </span>
                                                        </p>

                                                        {rangeDates.length > 1 && (
                                                            <p className="mt-1 text-[9px] text-gray-400">
                                                                {rangeDates.length} days
                                                            </p>
                                                        )}
                                                    </div>

                                                    <button
                                                        onClick={() => {
                                                            setUnavailableDates((previous) =>
                                                                previous.filter(
                                                                    (date) => !rangeDates.includes(date)
                                                                )
                                                            );
                                                            setSaved(false);
                                                        }}
                                                        className="text-gray-400 hover:text-red-500"
                                                        aria-label="Remove unavailable date range"
                                                    >
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            );
                                        })}


                                        {unavailableDates.length === 0 && (
                                            <p className="rounded-lg bg-[#f6f7f9] p-3 text-[10px] text-gray-400">
                                                No unavailable days added.
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-3 flex gap-2">
                                        <input
                                            type="date"
                                            min={today}
                                            value={selectedDate}
                                            onChange={(e) => setSelectedDate(e.target.value)}
                                            className="min-w-0 flex-1 rounded-lg border border-gray-200 px-2 text-[10px] outline-none"
                                        />

                                        <button
                                            onClick={() => setIsUnavailableModalOpen(true)}
                                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-[10px] font-medium hover:bg-gray-50"
                                        >
                                            Add unavailable days
                                        </button>
                                    </div>

                                    <p className="mt-2 text-[9px] text-gray-400">
                                        Select a date above to block bookings.
                                    </p>
                                </section>

                                {/* Booking rules */}
                                <section className="rounded-xl border border-gray-200 bg-white p-4">
                                    <h2 className="text-[13px] font-semibold">
                                        Booking rules
                                    </h2>

                                    <p className="mt-1 text-[10px] text-gray-500">
                                        Recommended settings — most creators keep these.
                                    </p>

                                    <div className="mt-4 space-y-4">
                                        <div className="flex items-center justify-between gap-2">
                                            <label className="text-[10px]">
                                                Break between calls
                                            </label>

                                            <select
                                                value={rules.breakTime}
                                                onChange={(e) =>
                                                    updateRule("breakTime", e.target.value)
                                                }
                                                className="rounded-lg bg-[#f6f7f9] px-2 py-2 text-[9px] outline-none"
                                            >
                                                <option value="0">No break</option>
                                                <option value="5">5 min</option>
                                                <option value="10">10 min</option>
                                                <option value="15">15 min</option>
                                                <option value="30">30 min</option>
                                                <option value="60">60 min</option>
                                            </select>
                                        </div>

                                        <div className="flex items-center justify-between gap-2">
                                            <label className="text-[10px]">
                                                Notice before a booking
                                            </label>

                                            <select
                                                value={rules.notice}
                                                onChange={(e) =>
                                                    updateRule("notice", e.target.value)
                                                }
                                                className="rounded-lg bg-[#f6f7f9] px-2 py-2 text-[9px] outline-none"
                                            >
                                                <option value="1">1 hour</option>
                                                <option value="2">2 hours</option>
                                                <option value="6">6 hours</option>
                                                <option value="12">12 hours</option>
                                                <option value="24">24 hours</option>
                                                <option value="48">48 hours</option>
                                            </select>
                                        </div>

                                        <div className="flex items-center justify-between gap-2">
                                            <label className="text-[10px]">
                                                Book up to
                                            </label>

                                            <select
                                                value={rules.bookAhead}
                                                onChange={(e) =>
                                                    updateRule("bookAhead", e.target.value)
                                                }
                                                className="rounded-lg bg-[#f6f7f9] px-2 py-2 text-[9px] outline-none"
                                            >
                                                <option value="7">7 days ahead</option>
                                                <option value="14">14 days ahead</option>
                                                <option value="30">30 days ahead</option>
                                                <option value="60">60 days ahead</option>
                                                <option value="90">90 days ahead</option>
                                            </select>
                                        </div>
                                    </div>

                                    <button
                                        onClick={resetRules}
                                        className="mt-5 text-[9px] font-medium text-gray-500 hover:text-black"
                                    >
                                        Reset to recommended
                                    </button>
                                </section>

                            </div>
                        </div>

                    </>
                ) : (
                    <section className="max-w-[650px] rounded-xl border border-gray-200 bg-white p-5">
                        <h2 className="text-[14px] font-semibold">
                            Call pricing
                        </h2>

                        <p className="mt-1 text-[10px] text-gray-500">
                            Set the price people pay to book a call with you.
                        </p>

                        <div className="mt-6">
                            <label className="text-[10px] font-medium text-gray-700">
                                Price per call
                            </label>

                            <div className="mt-2 flex h-11 items-center rounded-lg border border-gray-200 px-3">
                                <span className="mr-2 text-sm text-gray-400">₹</span>

                                <input
                                    type="number"
                                    min="0"
                                    value={callPrice}
                                    onChange={(e) => {
                                        setCallPrice(e.target.value);
                                        setSaved(false);
                                    }}
                                    className="w-full text-sm outline-none"
                                    placeholder="Enter your call price"
                                />
                            </div>
                        </div>

                        <p className="mt-3 text-[9px] text-gray-400">
                            Your price will be shown to people before they book.
                        </p>
                    </section>
                )}


                {/* Unsaved changes confirmation modal */}
                {showUnsavedModal && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 p-4">
                        <div className="w-full max-w-[360px] rounded-xl bg-white p-5 shadow-2xl">
                            <h2 className="text-[14px] font-semibold text-[#171717]">
                                Save changes to availability?
                            </h2>

                            <p className="mt-2 text-[10px] leading-4 text-gray-500">
                                You have changes that haven't been saved. If you leave now,
                                you'll lose them.
                            </p>

                            {validationError && (
                                <p className="mt-3 rounded-lg bg-red-50 p-3 text-[10px] leading-4 text-red-600">
                                    Please check your availability time slots. Make sure every enabled
                                    day has valid start and end times, and that slots do not overlap.
                                </p>
                            )}

                            <div className="mt-5 flex items-center justify-between gap-2">
                                <button
                                    onClick={handleDiscard}
                                    className="rounded-md px-3 py-2 text-[10px] font-medium text-gray-600 hover:bg-gray-100"
                                >
                                    Discard
                                </button>

                                <button
                                    onClick={handleSaveAndLeave}
                                    className="rounded-md bg-[#171717] px-4 py-2 text-[10px] font-medium text-white hover:bg-gray-700"
                                >
                                    Save and leave
                                </button>
                            </div>

                            <button
                                onClick={() => {
                                    setShowUnsavedModal(false);
                                    setPendingTab(null);
                                }}
                                className="mt-3 w-full text-center text-[9px] text-gray-500 hover:text-black"
                            >
                                Keep editing
                            </button>
                        </div>
                    </div>
                )}

                {/* Add unavailable days modal */}
                {isUnavailableModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-3 backdrop-blur-[1px]">

                        <div className="w-full max-w-[440px] overflow-hidden rounded-2xl bg-white p-5 shadow-2xl sm:p-6">

                            {/* Header */}
                            <div className="flex items-start justify-between">
                                <div>
                                    <h2 className="text-[15px] font-semibold tracking-tight text-[#171717]">
                                        Add unavailable days
                                    </h2>

                                    <p className="mt-1 text-[10px] leading-4 text-gray-500">
                                        Pick the days you're not available. No one can book you on these days.
                                    </p>
                                </div>

                                <button
                                    onClick={() => setIsUnavailableModalOpen(false)}
                                    className="ml-3 text-gray-400 transition hover:text-black"
                                    aria-label="Close modal"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            {/* Calendar */}
                            <div className="mt-4 rounded-xl border border-gray-200 p-3">

                                {/* Month navigation */}
                                <div className="mb-3 flex items-center justify-between">
                                    <button
                                        onClick={() => changeCalendarMonth(-1)}
                                        className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-black"
                                    >
                                        <ChevronLeft size={15} />
                                    </button>

                                    <h3 className="text-[11px] font-semibold text-gray-800">
                                        {monthLabel}
                                    </h3>

                                    <button
                                        onClick={() => changeCalendarMonth(1)}
                                        className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-black"
                                    >
                                        <ChevronRight size={15} />
                                    </button>
                                </div>

                                {/* Weekday headings */}
                                <div className="grid grid-cols-7 text-center">
                                    {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => (
                                        <span
                                            key={day}
                                            className="py-2 text-[9px] font-medium text-gray-400"
                                        >
                                            {day}
                                        </span>
                                    ))}
                                </div>

                                {/* Calendar dates */}
                                <div className="grid grid-cols-7">
                                    {calendarCells.map((date, index) => {
                                        if (!date) {
                                            return <div key={`empty-${index}`} />;
                                        }

                                        const dateString = [
                                            calendarYear,
                                            String(calendarMonthIndex + 1).padStart(2, "0"),
                                            String(date).padStart(2, "0"),
                                        ].join("-");

                                        const selected = modalSelectedDates.includes(dateString);
                                        const alreadyUnavailable = unavailableDates.includes(dateString);
                                        const pastDate = dateString < today;

                                        const isFirst = dateString === firstSelectedDate;
                                        const isLast = dateString === lastSelectedDate;
                                        const isMiddle =
                                            selected && !isFirst && !isLast;

                                        return (
                                            <button
                                                key={dateString}
                                                disabled={pastDate || alreadyUnavailable}
                                                onClick={() => toggleModalDate(dateString)}
                                                className={`mx-auto my-1 flex h-9 w-full max-w-[42px] items-center justify-center text-[10px] transition
                  ${isFirst && isLast
                                                        ? "rounded-lg bg-[#171717] font-semibold text-white"
                                                        : isFirst
                                                            ? "rounded-l-lg bg-[#171717] font-semibold text-white"
                                                            : isLast
                                                                ? "rounded-r-lg bg-[#171717] font-semibold text-white"
                                                                : isMiddle
                                                                    ? "rounded-none bg-gray-200 font-medium text-gray-900"
                                                                    : alreadyUnavailable
                                                                        ? "rounded-lg bg-gray-100 text-gray-400"
                                                                        : pastDate
                                                                            ? "rounded-lg text-gray-300"
                                                                            : "rounded-lg text-gray-700 hover:bg-gray-100"
                                                    }`}
                                            >
                                                {date}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Calendar note */}
                                <p className="mt-2 border-t border-gray-100 pt-2 text-[9px] text-gray-400">
                                    Select multiple dates to block them from bookings.
                                </p>
                            </div>

                            {/* Selected date summary */}
                            <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#f1f2f3] px-3 py-3">
                                <CalendarDays size={13} className="shrink-0 text-gray-500" />

                                <p className="text-[10px] font-medium text-gray-700">
                                    {selectedDateSummary}
                                </p>
                            </div>

                            {/* Optional note */}
                            <div className="mt-4">
                                <label className="text-[10px] font-semibold text-gray-700">
                                    Note for yourself (optional)
                                </label>

                                <input
                                    type="text"
                                    value={unavailableNote}
                                    onChange={(e) => setUnavailableNote(e.target.value)}
                                    placeholder="Goa shoot"
                                    className="mt-2 h-9 w-full rounded-lg border border-gray-200 px-3 text-[10px] text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-gray-400"
                                />
                            </div>

                            {/* Existing booking information */}
                            <div className="mt-4 rounded-xl bg-[#fff5e6] p-3">
                                <div className="flex items-center gap-2 text-[#b78336]">
                                    <span className="text-[13px]">⚠</span>
                                    <p className="text-[10px] font-semibold">
                                        Existing booking information
                                    </p>
                                </div>

                                <p className="mt-2 text-[9px] leading-4 text-[#9b7138]">
                                    Already booked calls will stay booked. If you can't make
                                    a call, cancel it from Upcoming so the person can pick
                                    another time.
                                </p>
                            </div>

                            {/* Footer */}
                            <div className="mt-4 flex items-center justify-end gap-2">
                                <button
                                    onClick={() => {
                                        setIsUnavailableModalOpen(false);
                                        setModalSelectedDates([]);
                                        setUnavailableNote("");
                                    }}
                                    className="rounded-lg border border-gray-200 px-4 py-2.5 text-[10px] font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={confirmUnavailableDates}
                                    disabled={modalSelectedDates.length === 0}
                                    className="rounded-lg bg-[#171717] px-4 py-2.5 text-[10px] font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Add unavailable days
                                </button>
                            </div>

                        </div>
                    </div>
                )}


            </div>
        </div>
    );
}

export default AvailabilityPage;
