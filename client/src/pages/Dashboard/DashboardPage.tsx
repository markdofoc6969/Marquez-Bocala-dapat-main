import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import UserService from "../../services/UserService";
import GenderServices from "../../services/GenderServices";

const DashboardPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [totalUsers, setTotalUsers] = useState<number | null>(null);
    const [totalGenders, setTotalGenders] = useState<number | null>(null);
    const [loadingStats, setLoadingStats] = useState(true);

    const handleUserFullNameFormat = () => {
        if (!user) return "";
        let fullName = `${user.user.first_name}`;
        if (user.user.last_name) fullName += ` ${user.user.last_name}`;
        return fullName;
    };

    useEffect(() => {
        document.title = "Dashboard";

        const fetchStats = async () => {
            try {
                const [usersRes, gendersRes] = await Promise.all([
                    UserService.loadUsers(1, ""),
                    GenderServices.loadGenders(),
                ]);

                if (usersRes.status === 200) {
                    const data = usersRes.data.users;
                    setTotalUsers(data.total ?? data.length ?? 0);
                }
                if (gendersRes.status === 200) {
                    setTotalGenders(gendersRes.data.genders.length ?? 0);
                }
            } catch (error) {
                console.error("Error fetching dashboard stats:", error);
            } finally {
                setLoadingStats(false);
            }
        };

        fetchStats();
    }, []);

    const statCards = [
        {
            label: "Total Users",
            value: totalUsers,
            icon: (
                <svg className="w-7 h-7 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-4.13a4 4 0 10-8 0 4 4 0 008 0zm6 0a4 4 0 10-8 0" />
                </svg>
            ),
            bg: "bg-blue-50 dark:bg-blue-900/20",
            action: () => navigate("/users"),
            actionLabel: "View Users",
        },
        {
            label: "Total Genders",
            value: totalGenders,
            icon: (
                <svg className="w-7 h-7 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
            ),
            bg: "bg-purple-50 dark:bg-purple-900/20",
            action: () => navigate("/genders"),
            actionLabel: "View Genders",
        },
    ];

    return (
        <div className="max-w-4xl mx-auto">
            {/* Welcome banner */}
            <div className="mb-8 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
                    Welcome back, {handleUserFullNameFormat()} 👋
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Here's a quick overview of your system.
                </p>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                {statCards.map((card, i) => (
                    <div
                        key={i}
                        className={`p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 flex items-center gap-5`}
                    >
                        <div className={`p-3 rounded-full ${card.bg}`}>
                            {card.icon}
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-gray-500 dark:text-gray-400">{card.label}</p>
                            <p className="text-3xl font-bold text-gray-800 dark:text-white">
                                {loadingStats ? (
                                    <span className="inline-block w-10 h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                                ) : (
                                    card.value ?? "—"
                                )}
                            </p>
                        </div>
                        <button
                            onClick={card.action}
                            className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium whitespace-nowrap"
                        >
                            {card.actionLabel} →
                        </button>
                    </div>
                ))}
            </div>

            {/* Quick links */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                <h2 className="text-lg font-semibold text-gray-700 dark:text-white mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                        onClick={() => navigate("/users")}
                        className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition text-left"
                    >
                        <span className="text-blue-500">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                            </svg>
                        </span>
                        <div>
                            <p className="font-medium text-gray-800 dark:text-white text-sm">Manage Users</p>
                            <p className="text-xs text-gray-400">Add, edit or remove users</p>
                        </div>
                    </button>
                    <button
                        onClick={() => navigate("/genders")}
                        className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition text-left"
                    >
                        <span className="text-purple-500">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                            </svg>
                        </span>
                        <div>
                            <p className="font-medium text-gray-800 dark:text-white text-sm">Manage Genders</p>
                            <p className="text-xs text-gray-400">Add, edit or remove gender entries</p>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
