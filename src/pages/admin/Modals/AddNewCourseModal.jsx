import React, { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import api from "../../../services/api";

const AddNewCourseModal = ({ isOpen, onClose, onNext }) => {
    const [categories, setCategories] = useState([]);
    const [instructors, setInstructors] = useState([]);
    const [formData, setFormData] = useState({
        title: "",
        instructorId: "",
        categoryId: "",
        level: "",
        price: "",
        hours: "",
        rate: "",
        certification: "",
        description: "",
        lectureNumber: "",
        thumbnailPath: "",
        contents: [],
    });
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

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            setFileUploading(true);
            setFormData((prev) => ({
                ...prev,
                thumbnailFile: file,
                thumbnailPath: URL.createObjectURL(file),
            }));
        } catch (err) {
            console.error("Failed to process image:", err);
            alert("Failed to process image.");
        } finally {
            setFileUploading(false);
        }
    };

    const handleNextStep = (e) => {
        e.preventDefault();

        if (!formData.thumbnailPath) {
            alert("Please upload a thumbnail image.");
            return;
        }
        if (!formData.categoryId || !formData.level || !formData.instructorId) {
            alert("Please fill all required fields.");
            return;
        }

        onNext({
            title: formData.title,
            instructorId: formData.instructorId,
            categoryId: formData.categoryId,
            level: formData.level,
            price: formData.price,
            hours: formData.hours,
            rate: formData.rate,
            certification: formData.certification,
            description: formData.description,
            lectureNumber: formData.lectureNumber,
            thumbnailPath: formData.thumbnailPath,
            thumbnailFile: formData.thumbnailFile,
            contents: formData.contents
        });
    };
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl p-8 relative overflow-y-auto max-h-[95vh]">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
                >
                    <FaTimes size={18} />
                </button>

                <h2 className="text-2xl font-semibold text-gray-800 mb-1">
                    Add Course
                </h2>
                <p className="text-sm text-gray-400 mb-6">Step 1 of 2</p>

                <form onSubmit={handleNextStep} className="space-y-5">
                    <div className="border border-gray-200 rounded-xl p-5 flex flex-col md:flex-row items-center gap-5">
                        <div className="flex-1 flex items-center justify-center border border-dashed border-gray-300 rounded-xl h-40 text-gray-400">
                            {formData.thumbnailPath ? (
                                <img
                                    src={formData.thumbnailPath}
                                    alt="Thumbnail Preview"
                                    className="h-full w-full object-cover rounded-xl"
                                />
                            ) : (
                                "Upload Image"
                            )}
                        </div>
                        <div className="text-sm text-gray-500">
                            <p>
                                <span className="font-medium">Size:</span> 700x430 pixels
                            </p>
                            <p>
                                <span className="font-medium">Supported Files:</span> .jpg,
                                .jpeg, .png, .gif
                            </p>
                            <input
                                type="file"
                                name="thumbnailFile"
                                accept="image/*"
                                onChange={handleFileChange}
                                disabled={fileUploading}
                                className="mt-2 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300 focus:outline-none"
                            />
                            {fileUploading && (
                                <p className="text-xs text-gray-500 mt-1">Uploading...</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="text-sm text-gray-600 font-medium">
                            Course Name
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Write here"
                            className="w-full mt-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-gray-300 focus:outline-none"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="text-sm text-gray-600 font-medium">
                                Category
                            </label>
                            <select
                                name="categoryId"
                                value={formData.categoryId}
                                onChange={handleChange}
                                className="w-full mt-1 border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-700 focus:ring-1 focus:ring-gray-300 focus:outline-none"
                                required
                            >
                                <option value="">Choose</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600 font-medium">
                                Level
                            </label>
                            <select
                                name="level"
                                value={formData.level}
                                onChange={handleChange}
                                className="w-full mt-1 border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-700 focus:ring-1 focus:ring-gray-300 focus:outline-none"
                                required
                            >
                                <option value="">Choose</option>
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="text-sm text-gray-600 font-medium">
                                Instructor
                            </label>
                            <select
                                name="instructorId"
                                value={formData.instructorId}
                                onChange={handleChange}
                                className="w-full mt-1 border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-700 focus:ring-1 focus:ring-gray-300 focus:outline-none"
                                required
                            >
                                <option value="">Choose</option>
                                {instructors.map((inst) => (
                                    <option key={inst.id} value={inst.id}>
                                        {inst.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="text-sm text-gray-600 font-medium">
                                Cost
                            </label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Write here"
                                className="w-full mt-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-gray-300 focus:outline-none"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="text-sm text-gray-600 font-medium">
                                Total Hours
                            </label>
                            <input
                                type="number"
                                name="hours"
                                value={formData.hours}
                                onChange={handleChange}
                                placeholder="Write here"
                                className="w-full mt-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-gray-300 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600 font-medium">
                                Rate (1 - 5)
                            </label>
                            <input
                                type="number"
                                name="rate"
                                value={formData.rate}
                                onChange={handleChange}
                                min="1"
                                max="5"
                                step="1.0"
                                placeholder="Enter rate"
                                className="w-full mt-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-gray-300 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm text-gray-600 font-medium">
                            Certification
                        </label>
                        <input
                            type="text"
                            name="certification"
                            value={formData.certification}
                            onChange={handleChange}
                            placeholder="Write here"
                            className="w-full mt-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-gray-300 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-gray-600 font-medium">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Write here"
                            rows="4"
                            className="w-full mt-1 border border-gray-200 rounded-xl px-4 py-2 text-sm resize-none focus:ring-1 focus:ring-gray-300 focus:outline-none"
                        ></textarea>
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 rounded-xl bg-black text-white hover:bg-gray-800 transition"
                        >
                            Next
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddNewCourseModal;
