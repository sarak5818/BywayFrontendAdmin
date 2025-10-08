import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiHome, FiUsers, FiBookOpen, FiLogOut, FiBell } from "react-icons/fi";
import { authService } from "../services/authService";

const AdminLayout = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        console.log(' [ADMIN LAYOUT] Checking authentication...');

        if (!authService.isAuthenticated()) {
            console.log(' Not authenticated - redirecting to login');
            navigate('/login');
            return;
        }
        console.log(' User is authenticated - access granted');
    }, []);

    const getPageTitle = () => {
        if (location.pathname.includes("instructors")) return "Instructors";
        if (location.pathname.includes("courses")) return "Courses";
        if (location.pathname.includes("dashboard")) return "Dashboard";
        return "";
    };

    const handleLogout = () => {
        authService.logout();
        navigate("/login");
    };

    return (
        <div className="flex h-screen bg-gray-50">
            <aside className="w-64 bg-white flex flex-col justify-between shadow-lg fixed h-full">
                <div>
                    <div className="p-6 flex items-center space-x-2">
                        <img src={`${import.meta.env.BASE_URL}byway-logo.png`} alt="logo" className="w-16 h-8" />
                        <span className=""></span>
                    </div>

                    <nav className="mt-4 space-y-1 px-4">
                        <Link
                            to="/dashboard"
                            className={`flex items-center gap-3 px-4 py-2 rounded-md ${location.pathname === "/dashboard"
                                ? "bg-blue-100 text-blue-600 font-semibold"
                                : "text-gray-700 hover:bg-gray-100"
                                }`}
                        >
                            <FiHome className="text-lg" />
                            <span>Dashboard</span>
                        </Link>

                        <Link
                            to="/instructors"
                            className={`flex items-center gap-3 px-4 py-2 rounded-md ${location.pathname === "/instructors"
                                ? "bg-blue-100 text-blue-600 font-semibold"
                                : "text-gray-700 hover:bg-gray-100"
                                }`}
                        >
                            <FiUsers className="text-lg" />
                            <span>Instructors</span>
                        </Link>

                        <Link
                            to="/courses"
                            className={`flex items-center gap-3 px-4 py-2 rounded-md ${location.pathname === "/courses"
                                ? "bg-blue-100 text-blue-600 font-semibold"
                                : "text-gray-700 hover:bg-gray-100"
                                }`}
                        >
                            <FiBookOpen className="text-lg" />
                            <span>Courses</span>
                        </Link>
                    </nav>
                </div>

                <div className="p-4">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 text-gray-600 hover:text-red-600 hover:bg-gray-100 transition px-4 py-2 rounded-md"
                    >
                        <FiLogOut className="text-lg" />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            <div className="flex-1 flex flex-col ml-64">
                <header className="bg-white px-8 py-4 border-b border-gray-100 flex items-center justify-between sticky top-0 z-10">
                    <div className="flex flex-col">
                        <h1 className="text-2xl font-semibold text-gray-800">{getPageTitle()}</h1>
                        <p className="text-gray-500 text-sm mt-1">
                            Dashboard / {getPageTitle()}
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <FiBell className="text-gray-500 text-xl cursor-pointer hover:text-gray-700" />
                    </div>
                </header>

                <main className="flex-1 p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;