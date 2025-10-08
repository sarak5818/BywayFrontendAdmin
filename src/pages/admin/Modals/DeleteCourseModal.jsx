import React from "react";
import { FaTimes, FaExclamationTriangle } from "react-icons/fa";

const DeleteCourseModal = ({ isOpen, onClose, course, onDelete }) => {
    if (!isOpen || !course) return null;

    const handleDelete = async () => {
        try {
            await onDelete(course.id);
            onClose();
        } catch (err) {
            console.error("Delete failed:", err);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
                >
                    <FaTimes size={18} />
                </button>

                <div className="text-center">
                    <FaExclamationTriangle className="mx-auto text-red-500 text-4xl mb-4" />
                    <h2 className="text-xl font-semibold text-gray-800 mb-2">Delete Course</h2>
                    <p className="text-gray-600 mb-6">
                        Are you sure you want to delete <span className="font-semibold text-gray-800">"{course.title}"</span>?
                        This action cannot be undone.
                    </p>
                </div>

                <div className="flex justify-center gap-3">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleDelete}
                        className="px-6 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteCourseModal;