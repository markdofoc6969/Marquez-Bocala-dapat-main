import { Link, useLocation } from "react-router-dom";
import { useSidebar } from "../contexts/SidebarContext"

const AppSidebar = () => {
    const {isOpen, toggleSidebar} = useSidebar()
    const location = useLocation()

    const sidebarItems = [
        {
            path: "/dashboard",
            text: "Dashboard",
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            ),
        },
        {
            path: "/genders",
            text: "Genders",
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
            ),
        },
        {
            path: "/users",
            text: "Users",
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-4.13a4 4 0 10-8 0 4 4 0 008 0zm6 0a4 4 0 10-8 0" />
                </svg>
            ),
        },
    ];

    return (
     <>
     {!isOpen && (
        <div 
            className="fixed inset-0 z-30 blur-lg sm:hidden" 
            onClick={toggleSidebar} 
        />
     )}
        <aside 
            id="logo-sidebar" 
            className={`fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform ${
                isOpen ? '-translate-x-full' : "translate-x-0"} 
                bg-white border-r border-gray-200 sm:translate-x-0 dark:bg-gray-800 dark:border-gray-700`}
            aria-label="Sidebar"
        >
            <div className="h-full px-3 pb-4 overflow-y-auto bg-white dark:bg-gray-800">
                <ul className="space-y-2 font-medium">
                    {sidebarItems.map((sidebarItem, index) => {
                        const isActive = location.pathname === sidebarItem.path ||
                            (sidebarItem.path !== '/dashboard' && location.pathname.startsWith(sidebarItem.path.replace('/s', '/')));
                        return (
                        <li key={index}>
                            <Link
                                to={sidebarItem.path}
                                className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
                                    isActive
                                        ? "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 font-semibold"
                                        : "text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                                }`}
                            >
                                <span className={isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-500 dark:text-gray-400"}>
                                    {sidebarItem.icon}
                                </span>
                                <span className="ms-1">{sidebarItem.text}</span>
                            </Link>
                        </li>
                        );
                    })}
                </ul>
            </div>
        </aside>
    </>
  )
}

export default AppSidebar
