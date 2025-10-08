import React, { useState, useEffect, useCallback } from "react";
import { FaPlus, FaSpinner, FaSearch, FaEye, FaEdit, FaTrashAlt } from "react-icons/fa";
import api from "../../services/api";
import { ViewModal, UpdateModal, DeleteModal, AddModal } from "./Modals";

const StarRating = ({ rate }) => {
    const numericRate = parseInt(rate, 10) || 0;
    return (
        <div className="flex" title={`${numericRate} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={i < numericRate ? "text-yellow-500 text-xl" : "text-gray-300 text-xl"}>★</span>
            ))}
        </div>
    );
};

const JOB_TITLES = {
    FullstackDeveloper: "Fullstack Developer",
    BackendDeveloper: "Backend Developer",
    FrontendDeveloper: "Frontend Developer",
    UXUIDesigner: "UX/UI Designer"
};

const Instructors = () => {
    const [instructors, setInstructors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedInstructor, setSelectedInstructor] = useState(null);
    const [viewOpen, setViewOpen] = useState(false);
    const [updateOpen, setUpdateOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);

    const fetchInstructors = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get("/api/Instructors");
            const data = Array.isArray(res.data) ? res.data : res.data?.data || [];
            const formattedData = data.map(inst => ({ ...inst, description: inst.bio || inst.description }));
            setInstructors(formattedData);
        } catch (err) {
            console.error("Failed to fetch instructors:", err);
            setInstructors([]);
        } finally { setLoading(false); }
    }, []);

    useEffect(() => { fetchInstructors(); }, [fetchInstructors]);

    const handleAdd = async (newInstructorData) => {
        try {
            const uniqueEmail = newInstructorData.email || `temp-add-${Date.now()}@instructor.com`;
            const payload = {
                name: newInstructorData.name,
                email: uniqueEmail,
                jobTitle: newInstructorData.jobTitle,
                rate: parseInt(newInstructorData.rate, 10) || 1,
                bio: newInstructorData.description || "No biography provided",
                profileImage: newInstructorData.profileImage || "https://via.placeholder.com/150",
            };
            await api.post("/api/Instructors", payload);
            setShowAddModal(false);
            fetchInstructors();
        } catch (err) {
            console.error("Failed to add instructor:", err);
            if (err.response) {
                console.error("Server validation error details:", err.response.data);
                alert(`Add Failed: ${err.response.data.title || err.response.statusText || err.message}. Check console for details.`);
            }
        }
    };

    const handleUpdate = async (updatedInstructor) => {
        try {
            const payload = {
                ...updatedInstructor,
                id: selectedInstructor.id,
                bio: updatedInstructor.description || selectedInstructor.bio || "No biography provided",
                rate: parseInt(updatedInstructor.rate, 10) || 1,
                email: updatedInstructor.email || selectedInstructor.email || `temp-update-${selectedInstructor.id}@instructor.com`,
                profileImage: updatedInstructor.profileImage || selectedInstructor.profileImage || "https://via.placeholder.com/150"
            };
            delete payload.description;

            await api.put(`/api/Instructors/${selectedInstructor.id}`, payload);
            setInstructors(prev => prev.map(inst => inst.id === selectedInstructor.id ? { ...inst, ...payload, description: payload.bio } : inst));
            setUpdateOpen(false);
        } catch (err) {
            console.error("Failed to update instructor:", err);
            if (err.response) {
                console.error("Server validation error details:", err.response.data);
                alert(`Update Failed: ${err.response.data.title || err.response.statusText || err.message}. Check console for details.`);
            }
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/api/Instructors/${id}`);
            setInstructors(prev => prev.filter(inst => inst.id !== id));
            setDeleteOpen(false);
        } catch (err) { console.error("Failed to delete instructor:", err); }
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    const filteredInstructors = instructors.filter(inst =>
        inst.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (JOB_TITLES[inst.jobTitle] || inst.jobTitle).toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.max(1, Math.ceil(filteredInstructors.length / itemsPerPage));
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentInstructors = filteredInstructors.slice(startIndex, startIndex + itemsPerPage);

    useEffect(() => {
        if (currentPage > totalPages) setCurrentPage(totalPages);
    }, [totalPages, currentPage]);


    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Instructors
            </h2>

            <div className="bg-white shadow-md rounded-2xl p-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        Instructors{" "}
                        <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                            {instructors.length}
                        </span>
                    </h3>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition"
                        >
                            <FaPlus size={14} /> Add Instructor
                        </button>
                        <div className="relative w-full md:w-64">
                            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search for Instructors"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-sm focus:ring-1 focus:ring-gray-300 focus:outline-none"
                            />
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-gray-600 text-sm uppercase">
                                <th className="py-3 px-5 font-semibold">Name</th>
                                <th className="py-3 px-5 font-semibold">Job Title</th>
                                <th className="py-3 px-5 font-semibold">Rate</th>
                                <th className="py-3 px-5 font-semibold text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="py-8 text-center text-gray-400 text-sm"
                                    >
                                        <FaSpinner className="animate-spin inline mr-2" />
                                        Loading Instructors...
                                    </td>
                                </tr>
                            ) : currentInstructors.length > 0 ? (
                                currentInstructors.map((inst, i) => (
                                    <tr
                                        key={inst.id || i}
                                        className="border-b border-gray-100 hover:bg-gray-50 transition"
                                    >
                                        <td className="py-4 px-5 font-medium text-gray-800">
                                            {inst.name}
                                        </td>
                                        <td className="py-4 px-5">
                                            {JOB_TITLES[inst.jobTitle] || inst.jobTitle}
                                        </td>
                                        <td className="py-4 px-5">
                                            <StarRating rate={inst.rate || 0} />
                                        </td>
                                        <td className="py-4 px-5 flex items-center justify-center gap-3 text-gray-500">
                                            <button
                                                onClick={() => {
                                                    setSelectedInstructor(inst);
                                                    setViewOpen(true);
                                                }}
                                                className="hover:text-blue-600"
                                            >
                                                <FaEye />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setSelectedInstructor(inst);
                                                    setUpdateOpen(true);
                                                }}
                                                className="hover:text-green-600"
                                            >
                                                <FaEdit />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setSelectedInstructor(inst);
                                                    setDeleteOpen(true);
                                                }}
                                                className="hover:text-red-600"
                                            >
                                                <FaTrashAlt />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="py-8 text-center text-gray-400 text-sm"
                                    >
                                        No instructors found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {totalPages >= 1 && (

                    <div className="flex justify-center items-center mt-6 gap-2 flex-wrap">
                        <button
                            onClick={() => setCurrentPage(1)}
                            disabled={currentPage === 1}
                            className={`px-3 py-2 rounded-lg border text-sm transition ${currentPage === 1
                                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                                : "border-gray-300 hover:bg-gray-100 text-gray-700"
                                }`}
                        >
                            « First
                        </button>

                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className={`px-3 py-2 rounded-lg border text-sm transition ${currentPage === 1
                                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                                : "border-gray-300 hover:bg-gray-100 text-gray-700"
                                }`}
                        >
                            ‹ Prev
                        </button>

                        {[...Array(totalPages)].map((_, i) => {
                            const page = i + 1;
                            const isCurrent = currentPage === page;

                            return (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`w-9 h-9 flex items-center justify-center rounded-lg border text-sm transition ${isCurrent
                                        ? "bg-black text-white border-black"
                                        : "border-gray-200 hover:bg-gray-100 text-gray-600"
                                        }`}
                                >
                                    {page}
                                </button>
                            );
                        })}

                        <button
                            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className={`px-3 py-2 rounded-lg border text-sm transition ${currentPage === totalPages
                                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                                : "border-gray-300 hover:bg-gray-100 text-gray-700"
                                }`}
                        >
                            Next ›
                        </button>

                        <button
                            onClick={() => setCurrentPage(totalPages)}
                            disabled={currentPage === totalPages}
                            className={`px-3 py-2 rounded-lg border text-sm transition ${currentPage === totalPages
                                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                                : "border-gray-300 hover:bg-gray-100 text-gray-700"
                                }`}
                        >
                            Last »
                        </button>
                    </div>
                )}

            </div>


            <AddModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} onAdd={handleAdd} />
            {selectedInstructor && <ViewModal isOpen={viewOpen} onClose={() => setViewOpen(false)} instructor={selectedInstructor} />}
            {selectedInstructor && <UpdateModal isOpen={updateOpen} onClose={() => setUpdateOpen(false)} instructor={selectedInstructor} onUpdate={handleUpdate} />}
            {selectedInstructor && <DeleteModal isOpen={deleteOpen} onClose={() => setDeleteOpen(false)} instructor={selectedInstructor} onDelete={handleDelete} />}
        </div>
    );
};

export default Instructors;
