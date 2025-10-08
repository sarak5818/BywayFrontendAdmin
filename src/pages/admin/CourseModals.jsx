import React, { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";

const ModalWrapper = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative animate-fadeIn">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
                >
                    <FaTimes />
                </button>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">{title}</h2>
                {children}
            </div>
        </div>
    );
};

export const AddCourseModal = ({ isOpen, onClose, onAdd }) => {
    const [form, setForm] = useState({
        title: "",
        category: "",
        instructor: "",
        price: "",
        rate: "",
        image: "",
        description: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        onAdd(form);
        onClose();
    };

    return (
        <ModalWrapper isOpen={isOpen} onClose={onClose} title="Add Course">
            <div className="space-y-4">
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Course Title"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300"
                />
                <input
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="Category"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300"
                />
                <input
                    name="instructor"
                    value={form.instructor}
                    onChange={handleChange}
                    placeholder="Instructor"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300"
                />
                <input
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="Price"
                    type="number"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300"
                />
                <input
                    name="rate"
                    value={form.rate}
                    onChange={handleChange}
                    placeholder="Rating (1-5)"
                    type="number"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300"
                />
                <input
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="Image URL"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300"
                />
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Description"
                    rows="3"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300"
                />
                <div className="flex justify-end gap-3 mt-4">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
                    >
                        Add Course
                    </button>
                </div>
            </div>
        </ModalWrapper>
    );
};

export const UpdateCourseModal = ({ isOpen, onClose, course, onUpdate }) => {
    const [form, setForm] = useState(course || {});

    useEffect(() => {
        setForm(course || {});
    }, [course]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        onUpdate(form);
        onClose();
    };

    return (
        <ModalWrapper isOpen={isOpen} onClose={onClose} title="Update Course">
            <div className="space-y-4">
                <input
                    name="title"
                    value={form.title || ""}
                    onChange={handleChange}
                    placeholder="Course Title"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300"
                />
                <input
                    name="category"
                    value={form.category || ""}
                    onChange={handleChange}
                    placeholder="Category"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300"
                />
                <input
                    name="price"
                    value={form.price || ""}
                    onChange={handleChange}
                    placeholder="Price"
                    type="number"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300"
                />
                <textarea
                    name="description"
                    value={form.description || ""}
                    onChange={handleChange}
                    placeholder="Description"
                    rows="3"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-gray-300"
                />
                <div className="flex justify-end gap-3 mt-4">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
                    >
                        Update
                    </button>
                </div>
            </div>
        </ModalWrapper>
    );
};

export const ViewCourseModal = ({ isOpen, onClose, course }) => {
    if (!course) return null;

    return (
        <ModalWrapper isOpen={isOpen} onClose={onClose} title="View Course">
            <div className="space-y-3">
                <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-40 object-cover rounded-xl"
                />
                <h3 className="text-lg font-semibold text-gray-800">{course.title}</h3>
                <p className="text-gray-500 text-sm">By {course.instructor}</p>
                <p className="text-gray-400 text-sm">{course.category}</p>
                <p className="text-gray-700 text-sm">{course.description}</p>
                <p className="text-gray-900 font-semibold mt-2">${course.price}</p>
            </div>
        </ModalWrapper>
    );
};

export const DeleteCourseModal = ({ isOpen, onClose, course, onDelete }) => {
    if (!course) return null;
    return (
        <ModalWrapper isOpen={isOpen} onClose={onClose} title="Delete Course">
            <p className="text-gray-600 mb-6">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-gray-800">{course.title}</span>?
            </p>
            <div className="flex justify-end gap-3">
                <button
                    onClick={onClose}
                    className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
                >
                    Cancel
                </button>
                <button
                    onClick={() => onDelete(course.id)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                    Delete
                </button>
            </div>
        </ModalWrapper>
    );
};
