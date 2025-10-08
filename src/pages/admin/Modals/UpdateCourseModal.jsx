import React, { useState, useEffect } from "react";
import { FaTimes, FaTrashAlt, FaPlus } from "react-icons/fa";
import { updateCourse } from "../../../services/CourseService";
import api from "../../../services/api";



const UpdateCourseModal = ({ isOpen, onClose, course, onUpdate }) => {
    const [step, setStep] = useState(1);
    const [categories, setCategories] = useState([]);
    const [instructors, setInstructors] = useState([]);
    const [formData, setFormData] = useState({
        id: "",
        title: "",
        instructorId: "",
        categoryId: "",
        level: "",
        price: "",
        description: "",
        lectureNumber: "",
        hours: "",
        certification: "",
        rate: "",
        thumbnailFile: null,
    });
    const [contents, setContents] = useState([
        { name: "", lecturesNumber: "", time: "" },
    ]);
    const [fileUploading, setFileUploading] = useState(false);

    useEffect(() => {
        const fetchDropdowns = async () => {
            try {
                const [catRes, instRes] = await Promise.all([
                    api.get("/api/Categories"),
                    api.get("/api/Instructors"),
                ]);
                setCategories(catRes.data || []);
                setInstructors(instRes.data || []);
            } catch (err) {
                console.error("Failed to load dropdown data:", err);
            }
        };
        if (isOpen) fetchDropdowns();
    }, [isOpen]);

    useEffect(() => {
        if (course) {
            setFormData({
                id: course.id || "",
                title: course.title || "",
                instructorId: course.instructorId || "",
                categoryId: course.categoryId || "",
                level: course.level || "Beginner",
                price: course.price || "",
                description: course.description || "",
                status: course.status || "Active",
                thumbnailPath: course.thumbnail || course.thumbnailPath || "",
                thumbnailFile: null
            });
            setContents(course.contents || [{ name: "", lecturesNumber: "", time: "" }]);
        }
    }, [course]);

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            setFileUploading(true);
            setFormData({
                ...formData,
                thumbnailFile: file,
                thumbnailPath: URL.createObjectURL(file),
            });
        } catch (err) {
            console.error("Failed to process image:", err);
        } finally {
            setFileUploading(false);
        }
    };

    const handleContentChange = (index, e) => {
        const { name, value } = e.target;
        const updated = [...contents];
        updated[index][name] = value;
        setContents(updated);
    };

    const handleAddContent = () =>
        setContents([...contents, { name: "", lecturesNumber: "", time: "" }]);
    const handleRemoveContent = (i) =>
        setContents(contents.filter((_, idx) => idx !== i));

    const handleNext = () => setStep(2);
    const handleBack = () => setStep(1);


    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log(" DEBUG UPDATE");
        console.log("FormData state:", formData);
        console.log("Course ID:", formData.id);
        console.log("Title:", formData.title);
        console.log("Price:", formData.price);
        console.log("CategoryId:", formData.categoryId);
        console.log("InstructorId:", formData.instructorId);
        console.log("Level:", formData.level);
        console.log("Status:", formData.status);
        console.log("ThumbnailFile:", formData.thumbnailFile);
        console.log("=======================");

        try {
            const submitData = new FormData();

            submitData.append("Id", formData.id);
            submitData.append("Title", formData.title);
            submitData.append("Description", formData.description || "");
            submitData.append("Price", formData.price);
            submitData.append("CategoryId", formData.categoryId);
            submitData.append("InstructorId", formData.instructorId);
            submitData.append("Level", formData.level);
            submitData.append("Status", formData.status || "Active");

            if (formData.thumbnailFile instanceof File) {
                submitData.append("ThumbnailFile", formData.thumbnailFile);
            }

            console.log("Updating course ID:", formData.id);
            await updateCourse(formData.id, submitData, true);

            onUpdate();
            onClose();
        } catch (err) {
            console.error(" Update failed:", err.response?.data?.errors);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl p-10 relative overflow-y-auto max-h-[95vh]">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-gray-500 hover:text-gray-800"
                >
                    <FaTimes size={20} />
                </button>

                <h2 className="text-[24px] font-semibold text-gray-800 mb-1">Update Course</h2>
                <p className="text-sm text-gray-400 mb-8">
                    {step === 1 ? "Edit course details below" : "Add or modify course content"}
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {step === 1 && (
                        <>
                            <div className="border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
                                <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl h-44 text-gray-400">
                                    {formData.thumbnailPath ? (
                                        <img
                                            src={formData.thumbnailPath}
                                            alt="Preview"
                                            className="h-full w-full object-cover rounded-2xl"
                                        />
                                    ) : (
                                        "Upload Image"
                                    )}
                                </div>
                                <div className="text-sm text-gray-500 w-full md:w-[45%]">
                                    <p>
                                        <span className="font-medium">Size:</span> 700x430 pixels
                                    </p>
                                    <p>
                                        <span className="font-medium">File Support:</span> .jpg, .jpeg, .png
                                    </p>
                                    <input
                                        type="file"
                                        name="thumbnailFile"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        disabled={fileUploading}
                                        className="mt-3 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-gray-300 focus:outline-none"
                                    />
                                    {fileUploading && (
                                        <p className="text-xs text-gray-400 mt-1">Uploading...</p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="text-sm text-gray-600 font-medium">Course Name</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={(e) =>
                                        setFormData({ ...formData, title: e.target.value })
                                    }
                                    className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-gray-300"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                <div>
                                    <label className="text-sm text-gray-600 font-medium">Category</label>
                                    <select
                                        value={formData.categoryId}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                categoryId: e.target.value,
                                            })
                                        }
                                        className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:ring-2 focus:ring-gray-300"
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>
                                                {cat.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="text-sm text-gray-600 font-medium">Level</label>
                                    <select
                                        name="level"
                                        value={formData.level}
                                        onChange={(e) =>
                                            setFormData({ ...formData, level: e.target.value })
                                        }
                                        className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:ring-2 focus:ring-gray-300"
                                    >
                                        <option value="">Select Level</option>
                                        <option value="Beginner">Beginner</option>
                                        <option value="Intermediate">Intermediate</option>
                                        <option value="Advanced">Advanced</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-sm text-gray-600 font-medium">Instructor</label>
                                    <select
                                        value={formData.instructorId}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                instructorId: e.target.value,
                                            })
                                        }
                                        className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:ring-2 focus:ring-gray-300"
                                    >
                                        <option value="">Select Instructor</option>
                                        {instructors.map((inst) => (
                                            <option key={inst.id} value={inst.id}>
                                                {inst.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                <div>
                                    <label className="text-sm text-gray-600 font-medium">Cost</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={(e) =>
                                            setFormData({ ...formData, price: e.target.value })
                                        }
                                        className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-gray-300"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-600 font-medium">Total Hours</label>
                                    <input
                                        type="number"
                                        name="hours"
                                        value={formData.hours}
                                        onChange={(e) =>
                                            setFormData({ ...formData, hours: e.target.value })
                                        }
                                        className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-gray-300"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-600 font-medium">Rate</label>
                                    <input
                                        type="number"
                                        name="rate"
                                        value={formData.rate}
                                        min="1"
                                        max="5"
                                        step="1.0"
                                        placeholder="Enter rate"
                                        onChange={(e) =>
                                            setFormData({ ...formData, rate: e.target.value })
                                        }
                                        className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-gray-300"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-sm text-gray-600 font-medium">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={(e) =>
                                        setFormData({ ...formData, description: e.target.value })
                                    }
                                    rows="4"
                                    className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-gray-300"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-gray-600 font-medium">Certification</label>
                                <input
                                    type="text"
                                    name="certification"
                                    value={formData.certification}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            certification: e.target.value,
                                        })
                                    }
                                    className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-gray-300"
                                />
                            </div>
                        </>
                    )}

                    {step === 2 && (
                        <div>
                            <h3 className="text-lg font-semibold mb-4 text-gray-800">
                                Course Content
                            </h3>
                            {contents.map((content, index) => (
                                <div
                                    key={index}
                                    className="bg-gray-50 p-5 rounded-2xl mb-4 border border-gray-100"
                                >
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        name="name"
                                        value={content.name}
                                        onChange={(e) => handleContentChange(index, e)}
                                        className="w-full border border-gray-200 rounded-xl p-2.5 mb-3 text-sm focus:ring-2 focus:ring-gray-300"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Time"
                                        name="time"
                                        value={content.time}
                                        onChange={(e) => handleContentChange(index, e)}
                                        className="w-full border border-gray-200 rounded-xl p-2.5 mb-3 text-sm focus:ring-2 focus:ring-gray-300"
                                    />
                                    <input
                                        type="number"
                                        placeholder="Lectures Number"
                                        name="lecturesNumber"
                                        value={content.lecturesNumber}
                                        onChange={(e) => handleContentChange(index, e)}
                                        className="w-full border border-gray-200 rounded-xl p-2.5 mb-3 text-sm focus:ring-2 focus:ring-gray-300"
                                    />
                                    {contents.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveContent(index)}
                                            className="flex items-center gap-1 text-red-500 text-sm mt-1"
                                        >
                                            <FaTrashAlt /> Remove
                                        </button>
                                    )}
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={handleAddContent}
                                className="flex items-center justify-center w-full py-2.5 border border-dashed border-gray-300 rounded-xl mb-5 text-gray-500 hover:border-gray-400"
                            >
                                <FaPlus className="mr-2" /> Add Another Content
                            </button>
                        </div>
                    )}

                    <div className="flex justify-end gap-3 mt-8">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 rounded-xl bg-red-50 text-red-500 font-medium hover:bg-red-100"
                        >
                            Cancel
                        </button>

                        {step === 1 && (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="px-6 py-2.5 rounded-xl bg-black text-white font-medium hover:bg-gray-800"
                            >
                                Next
                            </button>
                        )}

                        {step === 2 && (
                            <>
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="px-6 py-2.5 rounded-xl bg-gray-200 text-gray-700 font-medium hover:bg-gray-300"
                                >
                                    Back
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2.5 rounded-xl bg-black text-white font-medium hover:bg-gray-800"
                                >
                                    Save Changes
                                </button>
                            </>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateCourseModal;
