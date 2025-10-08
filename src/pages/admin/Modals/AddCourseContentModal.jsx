import React, { useState } from "react";
import { FaTrashAlt, FaPlus } from "react-icons/fa";
import { createPortal } from "react-dom";

const AddCourseContentModal = ({ isOpen, onBack, onCancel, onSubmit }) => {
    const [contents, setContents] = useState([{ name: "", lecturesNumber: "", time: "" }]);
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleChange = (index, e) => {
        const { name, value } = e.target;
        const updated = [...contents];
        updated[index][name] = value;
        setContents(updated);
    };

    const handleAddContent = () => {
        setContents([...contents, { name: "", lecturesNumber: "", time: "" }]);
    };

    const handleRemoveContent = (index) => {
        setContents(contents.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await onSubmit(contents);
        } catch (err) {
            console.error("Failed to save course contents:", err);
            alert("Failed to save course contents.");
        } finally {
            setLoading(false);
        }
    };


    return createPortal(
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl shadow-lg max-w-2xl w-full relative">
                <h2 className="text-lg font-semibold mb-2">Add Course Content</h2>
                <p className="text-sm text-gray-500 mb-6">Step 2 of 2</p>

                <form onSubmit={handleSubmit}>
                    {contents.map((content, index) => (
                        <div key={index} className="bg-gray-50 p-4 rounded-xl mb-4 border border-gray-100">
                            <div className="grid grid-cols-2 gap-4 mb-3">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={content.name}
                                        onChange={(e) => handleChange(index, e)}
                                        placeholder="Write here"
                                        className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                                    <input
                                        type="text"
                                        name="time"
                                        value={content.time}
                                        onChange={(e) => handleChange(index, e)}
                                        placeholder="Write here"
                                        className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 items-end">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Lectures Number</label>
                                    <input
                                        type="number"
                                        name="lecturesNumber"
                                        value={content.lecturesNumber}
                                        onChange={(e) => handleChange(index, e)}
                                        placeholder="Write here"
                                        className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                                        required
                                    />
                                </div>
                                {contents.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveContent(index)}
                                        className="text-red-500 text-sm flex items-center justify-center gap-1 hover:text-red-600"
                                    >
                                        <FaTrashAlt className="text-red-400" /> Remove
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={handleAddContent}
                        className="flex items-center justify-center w-full py-2 border border-dashed border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 mb-6"
                    >
                        <FaPlus className="mr-1" /> Add Another Content
                    </button>

                    <div className="flex justify-between">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200"
                        >
                            Cancel
                        </button>

                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={onBack}
                                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
                            >
                                Back
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-gray-900 text-white px-8 py-2 rounded-lg hover:bg-black"
                            >
                                {loading ? "Saving..." : "Add"}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};

export default AddCourseContentModal;
