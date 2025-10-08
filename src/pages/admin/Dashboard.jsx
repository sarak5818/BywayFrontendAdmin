import React from "react";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";
import { FaUser, FaBook, FaList } from "react-icons/fa";

const Dashboard = () => {
    const lineData = [
        { month: "SEP", deposits: 80, withdrawals: 40 },
        { month: "OCT", deposits: 100, withdrawals: 60 },
        { month: "NOV", deposits: 108, withdrawals: 70 },
        { month: "DEC", deposits: 90, withdrawals: 50 },
        { month: "JAN", deposits: 95, withdrawals: 65 },
    ];

    const pieData = [
        { name: "Instructors", value: 60 },
        { name: "Categories", value: 20 },
        { name: "Courses", value: 20 },
    ];

    const COLORS = ["#3b82f6", "#38bdf8", "#a5b4fc"];

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-xl p-6 shadow flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">50</h2>
                        <p className="text-gray-600">Instructors</p>
                    </div>
                    <FaUser className="text-2xl text-blue-600" />
                </div>

                <div className="bg-white rounded-xl p-6 shadow flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">10</h2>
                        <p className="text-gray-600">Categories</p>
                    </div>
                    <FaList className="text-2xl text-blue-600" />
                </div>

                <div className="bg-white rounded-xl p-6 shadow flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">36</h2>
                        <p className="text-gray-600">Courses</p>
                    </div>
                    <FaBook className="text-2xl text-blue-600" />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 shadow flex flex-col justify-between h-[350px]">
                    <div className="mb-4">
                        <h2 className="text-lg font-bold mb-2">Wallet</h2>
                        <p className="text-3xl font-extrabold text-gray-900">$37.5K</p>
                        <div className="flex items-center space-x-2 mt-1">
                            <span className="text-sm text-gray-500">Wallet Balance</span>
                            <span className="text-green-600 text-sm font-semibold">
                                +2.45%
                            </span>
                        </div>
                        <div className="flex items-center space-x-2 mt-2">
                            <span className="text-green-600 text-lg">✔</span>
                            <span className="text-gray-700 text-sm font-medium">
                                On your account
                            </span>
                        </div>
                    </div>

                    <div className="flex-1">
                        <ResponsiveContainer width="100%" height={180}>
                            <LineChart data={lineData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                                <YAxis hide />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#fff",
                                        border: "1px solid #e5e7eb",
                                        borderRadius: "8px",
                                        padding: "6px 10px",
                                        fontSize: "14px",
                                    }}
                                    formatter={(value) => [`$${value}.00`, ""]}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="deposits"
                                    stroke="#4f46e5"
                                    strokeWidth={3}
                                    dot={{ r: 6, fill: "#4f46e5" }}
                                    activeDot={{ r: 8, fill: "#4f46e5" }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="withdrawals"
                                    stroke="#38bdf8"
                                    strokeWidth={3}
                                    dot={{ r: 6, fill: "#38bdf8" }}
                                    activeDot={{ r: 8, fill: "#38bdf8" }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="flex justify-around text-sm mt-2">
                        <span className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-indigo-600 rounded-full"></span>{" "}
                            Deposits
                        </span>
                        <span className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-cyan-400 rounded-full"></span>{" "}
                            Withdrawals
                        </span>
                    </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow">
                    <h2 className="text-lg font-bold mb-4">Statistics</h2>

                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                outerRadius={90}
                                dataKey="value"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>

                    <div className="flex justify-around mt-4 text-sm">
                        <div>
                            <span className="block font-bold text-blue-600">60%</span>
                            <span className="text-black font-bold">Instructors</span>
                        </div>
                        <div>
                            <span className="block font-bold text-cyan-400">20%</span>
                            <span className="text-black font-bold">Categories</span>
                        </div>
                        <div>
                            <span className="block font-bold text-indigo-300">20%</span>
                            <span className="text-gray-900 font-bold">Courses</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;