import { useNavigate, useLocation } from "react-router-dom";
import AvailabilityPage from "../pages/AvailabilityPage";
import BookingsPage from "../pages/BookingsPage";
import CallNotification from "./CallNotification";
import { useState } from "react";
import {
    Home,
    CalendarDays,
    MessageCircle,
    ChartNoAxesColumn,
    BriefcaseBusiness,
    Zap,
    CalendarClock,
    Wallet,
    GraduationCap,
    ChevronRight,
    ChevronsUpDown,
    Menu,
    X,
} from "lucide-react";

const navigation = [
    {
        title: "OVERVIEW",
        items: [
            { name: "Home", icon: Home },
            { name: "Bookings", icon: CalendarDays },
            { name: "Messages", icon: MessageCircle },
            { name: "Analytics", icon: ChartNoAxesColumn },
        ],
    },
    {
        title: "MAIN",
        items: [
            { name: "Brands & Work", icon: BriefcaseBusiness, badge: "3" },
            { name: "DM Automation", icon: Zap },
            { name: "Scheduling Posts", icon: CalendarClock },
        ],
    },
    {
        title: "MORE",
        items: [
            { name: "Wallet & Earnings", icon: Wallet },
            { name: "Learn & Earn", icon: GraduationCap },
        ],
    },
];

function DashboardLayout() {
    const [activePage, setActivePage] = useState("Bookings");
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const isAvailabilityPage =
        location.pathname === "/dashboard/availability";

    return (
        <div className="flex min-h-screen bg-white text-[#171717]">
            <CallNotification />
            {/* Mobile menu */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="fixed left-4 top-4 z-[60] rounded-lg border bg-white p-2 md:hidden"
            >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col border-r border-gray-200 bg-[#f7f8fa] transition-transform md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex h-[72px] items-center px-6">
                    <div className="mr-2 h-4 w-4 rounded-[4px] bg-[#171717]" />
                    <span className="text-[17px] font-bold tracking-tight">
                        Creators<span className="text-gray-400">.app</span>
                    </span>
                </div>

                {/* Website */}
                <div className="px-5">
                    <p className="mb-3 text-[9px] font-medium text-gray-400">
                        YOUR WEBSITE
                    </p>

                    <button className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white p-3 text-left">
                        <div className="flex items-center gap-2">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#222] text-[10px] text-white">
                                KD
                            </div>
                            <span className="text-[11px]">creators.app/tejaswiniuppu</span>
                        </div>
                        <ChevronRight size={15} className="text-gray-400" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="mt-7 flex-1 space-y-6 overflow-y-auto px-4">
                    {navigation.map((group) => (
                        <div key={group.title}>
                            <p className="mb-2 px-2 text-[9px] font-medium tracking-wide text-gray-400">
                                {group.title}
                            </p>

                            <div className="space-y-1">
                                {group.items.map((item) => {
                                    const Icon = item.icon;
                                    const active = activePage === item.name;

                                    return (
                                        <button
                                            key={item.name}
                                            onClick={() => {
                                                setActivePage(item.name);
                                                setSidebarOpen(false);
                                            }}
                                            className={`flex h-9 w-full items-center justify-between rounded-md px-2.5 text-left text-[12px] transition ${active
                                                ? "bg-white font-semibold text-black shadow-sm"
                                                : "text-gray-600 hover:bg-white"
                                                }`}
                                        >
                                            <span className="flex items-center gap-2.5">
                                                <Icon size={15} />
                                                {item.name}
                                            </span>

                                            {item.badge && (
                                                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] text-white">
                                                    {item.badge}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>

                {/* Profile */}
                <button className="m-4 flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#222] text-[10px] text-white">
                            KD
                        </div>
                        <div className="text-left">
                            <p className="text-[11px] font-medium">Tejaswini Uppu</p>
                            <p className="text-[9px] text-gray-400">
                                aswinitej27@gmail.com
                            </p>
                        </div>
                    </div>
                    <ChevronsUpDown size={15} className="text-gray-400" />
                </button>
            </aside>

            {/* Main content */}
            <main className="min-w-0 flex-1 px-5 pb-10 pt-20 md:ml-[250px] md:px-8 md:pt-8">
                <div className="mx-auto max-w-[1200px]">
                    {!isAvailabilityPage && activePage === "Bookings" ? (
                        <BookingsPage />
                    ) : isAvailabilityPage ? (
                        <AvailabilityPage
                            onBack={() => navigate("/dashboard")}
                        />
                    ) : (
                        <section className="rounded-xl border border-gray-200 p-8">
                            <h2 className="text-lg font-semibold">{activePage}</h2>
                            <p className="mt-2 text-xs text-gray-500">
                                This section will be implemented in the next stage.
                            </p>
                        </section>
                    )}
                </div>
            </main>
        </div>
    );
}

export default DashboardLayout;
