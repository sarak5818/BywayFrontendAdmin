import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";

const ViewCourseModal = ({ isOpen, onClose, course }) => {
    const [step, setStep] = useState(1);

    if (!isOpen || !course) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-5xl p-10 relative overflow-y-auto max-h-[95vh]">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-gray-500 hover:text-gray-800"
                >
                    <FaTimes size={20} />
                </button>

                <h2 className="text-[24px] font-semibold text-gray-800 mb-1">
                    View Course
                </h2>
                <p className="text-sm text-gray-400 mb-8">
                    Step {step} of 2
                </p>

                {step === 1 && (
                    <>
                        <div className="border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
                            <div className="flex-1 flex items-center justify-center border border-dashed border-gray-300 rounded-2xl h-44 text-gray-400">
                                {course.thumbnail ? (
                                    <img
                                        src={`http://localhost:5294${course.thumbnail}`}
                                        alt={course.title}
                                        className="h-full w-full object-cover rounded-2xl"
                                    />
                                ) : (
                                    "No Image"
                                )}
                            </div>
                            <div className="text-sm text-gray-500">
                                <p>
                                    <span className="font-medium">Size:</span>{" "}
                                    700x430 pixels
                                </p>
                                <p>
                                    <span className="font-medium">
                                        File Support:
                                    </span>{" "}
                                    .jpg, .jpeg, .png, .gif
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                            <div>
                                <label className="text-sm text-gray-600 font-medium">
                                    Course Name
                                </label>
                                <input
                                    type="text"
                                    value={course.title || ""}
                                    readOnly
                                    className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-gray-50"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-gray-600 font-medium">
                                    Level
                                </label>
                                <input
                                    type="text"
                                    value={course.level || ""}
                                    readOnly
                                    className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-gray-50"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-gray-600 font-medium">
                                    Category
                                </label>
                                <input
                                    type="text"
                                    value={course.categoryName || ""}
                                    readOnly
                                    className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-gray-50"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-gray-600 font-medium">
                                    Instructor
                                </label>
                                <input
                                    type="text"
                                    value={course.instructorName || ""}
                                    readOnly
                                    className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-gray-50"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-gray-600 font-medium">
                                    Total Hours
                                </label>
                                <input
                                    type="text"
                                    value={course.hours || ""}
                                    readOnly
                                    className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-gray-50"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-gray-600 font-medium">
                                    Price
                                </label>
                                <input
                                    type="text"
                                    value={course.price ? `$${course.price}` : ""}
                                    readOnly
                                    className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-gray-50"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-gray-600 font-medium">
                                    Rate
                                </label>
                                <div className="flex items-center mt-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span
                                            key={star}
                                            className={`text-xl ${course.rating >= star
                                                ? "text-yellow-400"
                                                : "text-gray-300"
                                                }`}
                                        >
                                            ★
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-sm text-gray-600 font-medium">
                                    Certification
                                </label>
                                <input
                                    type="text"
                                    value={course.certification || "N/A"}
                                    readOnly
                                    className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-gray-50"
                                />
                            </div>
                        </div>

                        <div className="mt-6">
                            <label className="text-sm text-gray-600 font-medium">
                                Description
                            </label>
                            <textarea
                                value={course.description || ""}
                                readOnly
                                rows="4"
                                className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2 text-sm bg-gray-50 resize-none"
                            ></textarea>
                        </div>
                    </>
                )}

                {step === 2 && (
                    <>
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">
                            Course Content
                        </h3>
                        {course.contents && course.contents.length > 0 ? (
                            <div className="space-y-4">
                                {course.contents.map((c, i) => (
                                    <div
                                        key={i}
                                        className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-sm"
                                    >
                                        <p className="font-medium text-gray-800 mb-1">
                                            {c.name || `Content ${i + 1}`}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            Lectures: {c.lecturesNumber || "N/A"}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            Time: {c.time || "N/A"}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500">No contents available.</p>
                        )}
                    </>
                )}

                <div className="flex justify-end gap-3 mt-10">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-6 py-2.5 rounded-xl bg-red-50 text-red-500 font-medium hover:bg-red-100 transition"
                    >
                        Cancel
                    </button>

                    {step === 1 && (
                        <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="px-6 py-2.5 rounded-xl bg-black text-white font-medium hover:bg-gray-800 transition"
                        >
                            Next
                        </button>
                    )}

                    {step === 2 && (
                        <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="px-6 py-2.5 rounded-xl bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition"
                        >
                            Back
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ViewCourseModal;
