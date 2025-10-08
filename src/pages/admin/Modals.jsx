import React, { useState } from "react";

const JOB_TITLES = {
    FullstackDeveloper: "Fullstack Developer",
    BackendDeveloper: "Backend Developer",
    FrontendDeveloper: "Frontend Developer",
    UXUIDesigner: "UX/UI Designer"
};

const StarRating = ({ rate, editable = false, onRateChange }) => {
    const numericRate = parseInt(rate, 10) || 0;
    const stars = [1, 2, 3, 4, 5];
    return (
        <div className="flex space-x-1">
            {stars.map((star) => (
                <span
                    key={star}
                    className={`cursor-${editable ? 'pointer' : 'default'} text-2xl transition-colors`}
                    style={{ color: star <= numericRate ? '#ffc107' : '#e4e5e9' }}
                    onClick={() => editable && onRateChange(star)}
                >
                    ★
                </span>
            ))}
        </div>
    );
};

const FormField = ({ label, name, type = 'text', value, onChange, placeholder = 'Write here', required = false, children, isSelect = false, isTextArea = false }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        {isSelect ? (
            <select name={name} value={value} onChange={onChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors bg-white appearance-none" required={required}>
                {children}
            </select>
        ) : isTextArea ? (
            <textarea name={name} value={value} onChange={onChange} placeholder={placeholder} className="w-full border border-gray-300 rounded-lg px-4 py-2 resize-none focus:outline-none focus:border-blue-500 transition-colors" rows={3} required={required} />
        ) : (
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
                required={required}
            />
        )}
    </div>
);


export const ViewModal = ({ isOpen, onClose, instructor }) => {
    if (!isOpen) return null;

    const ImagePlaceholder = () => (
        <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center border-4 border-white shadow-md">
                <div className="w-12 h-12 bg-gray-300 rounded-full" />
            </div>
            <div className="absolute bottom-0 right-0 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center cursor-pointer border-2 border-white">
                <span className="text-white text-lg">📸</span>
            </div>
        </div>
    );


    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold">View Instructor</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
                        <span className="text-2xl font-light">×</span>
                    </button>
                </div>

                <div className="p-8 space-y-6">
                    <ImagePlaceholder />

                    <div className="space-y-4">
                        <label className="block text-sm font-medium text-gray-700">Nama</label>
                        <div className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-50 text-gray-700">
                            {instructor.name || "Write here"}
                        </div>
                    </div>

                    <div className="flex space-x-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700">Job Title</label>
                            <div className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-50 text-gray-700">
                                {JOB_TITLES[instructor.jobTitle] || "Choose"}
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Rate</label>
                            <StarRating rate={instructor.rate} />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <div className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-50 text-gray-700 h-24 overflow-y-auto">
                            {instructor.bio || "Write here"}
                        </div>
                    </div>
                    <p className="text-sm text-gray-500">Email: {instructor.email || "-"}</p>
                    <p className="text-sm text-gray-500">Image URL: {instructor.profileImage || "-"}</p>
                </div>
            </div>
        </div>
    );
};

export const UpdateModal = ({ isOpen, onClose, instructor, onUpdate }) => {
    const [formData, setFormData] = useState({
        name: instructor.name || "",
        email: instructor.email || "",
        jobTitle: instructor.jobTitle || "",
        rate: parseInt(instructor.rate, 10) || 0,
        description: instructor.bio || instructor.description || "",
        profileImage: instructor.profileImage || ""
    });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleRateChange = (newRate) => setFormData({ ...formData, rate: newRate });

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdate(formData);
    };
    if (!isOpen) return null;

    const ImagePlaceholder = () => (
        <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center border-4 border-white shadow-md">
                <div className="w-12 h-12 bg-gray-300 rounded-full" />
            </div>
            <div className="absolute bottom-0 right-0 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center cursor-pointer border-2 border-white">
                <span className="text-white text-lg">📸</span>
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold">Update Instructor</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
                        <span className="text-2xl font-light">×</span>
                    </button>
                </div>

                <form className="space-y-6 p-8" onSubmit={handleSubmit}>
                    <ImagePlaceholder />

                    <FormField label="Nama" name="name" value={formData.name} onChange={handleChange} required />

                    <input type="hidden" name="email" value={formData.email} onChange={handleChange} />
                    <input type="hidden" name="profileImage" value={formData.profileImage} onChange={handleChange} />

                    <div className="flex space-x-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700">Job Title</label>
                            <select name="jobTitle" value={formData.jobTitle} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors bg-white appearance-none" required>
                                <option value="">Choose</option>
                                {Object.keys(JOB_TITLES).map(key => <option key={key} value={key}>{JOB_TITLES[key]}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Rate</label>
                            <StarRating rate={formData.rate} editable onRateChange={handleRateChange} />
                            <input type="hidden" name="rate" value={formData.rate} />
                        </div>
                    </div>

                    <FormField label="Description" name="description" value={formData.description} onChange={handleChange} placeholder="Write here" isTextArea />

                    <div className="flex justify-start gap-4 pt-4">
                        <button type="button" onClick={onClose} className="px-8 py-3 rounded-xl bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 px-8 py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-800 transition">
                            Update
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export const AddModal = ({ isOpen, onClose, onAdd }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        jobTitle: "",
        rate: 0,
        description: "",
        profileImage: ""
    });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleRateChange = (newRate) => setFormData({ ...formData, rate: newRate });

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd(formData);
        setFormData({ name: "", email: "", jobTitle: "", rate: 0, description: "", profileImage: "" });
    };

    if (!isOpen) return null;

    const ImagePlaceholder = () => (
        <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center border-4 border-white shadow-md">
                <div className="w-12 h-12 bg-gray-300 rounded-full" />
            </div>
            <div className="absolute bottom-0 right-0 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center cursor-pointer border-2 border-white">
                <span className="text-white text-lg">📸</span>
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold">Add Instructor</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
                        <span className="text-2xl font-light">×</span>
                    </button>
                </div>

                <form className="space-y-6 p-8" onSubmit={handleSubmit}>
                    <ImagePlaceholder />

                    <FormField label="Nama" name="name" value={formData.name} onChange={handleChange} required />

                    <input type="hidden" name="email" value={formData.email} onChange={handleChange} />
                    <input type="hidden" name="profileImage" value={formData.profileImage} onChange={handleChange} />

                    <div className="flex space-x-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700">Job Title</label>
                            <select name="jobTitle" value={formData.jobTitle} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors bg-white appearance-none" required>
                                <option value="">Choose</option>
                                {Object.keys(JOB_TITLES).map(key => <option key={key} value={key}>{JOB_TITLES[key]}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Rate</label>
                            <StarRating rate={formData.rate} editable onRateChange={handleRateChange} />
                            <input type="hidden" name="rate" value={formData.rate} />
                        </div>
                    </div>

                    <FormField label="Description" name="description" value={formData.description} onChange={handleChange} placeholder="Write here" isTextArea />

                    <div className="flex justify-start gap-4 pt-4">
                        <button type="button" onClick={onClose} className="px-8 py-3 rounded-xl bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 px-8 py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-800 transition">
                            Add
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export const DeleteModal = ({ isOpen, onClose, instructor, onDelete }) => {
    if (!isOpen) return null;

    const handleDelete = () => {
        onDelete(instructor.id);
        onClose();
    };

    const DeleteIcon = () => (
        <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center rounded-full bg-red-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span className="absolute mt-10 ml-6 w-6 h-6 rounded-full bg-white border border-red-500 flex items-center justify-center">
                <span className="text-red-500 text-sm font-bold">×</span>
            </span>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-end p-4">
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
                        <span className="text-2xl font-light">×</span>
                    </button>
                </div>

                <div className="p-8 text-center">
                    <DeleteIcon />

                    <p className="text-gray-700 text-lg mb-8">
                        Are you sure you want to delete this
                        <br />
                        Instructor **{instructor.name}** ?
                    </p>

                    <div className="flex gap-4">
                        <button onClick={onClose} className="flex-1 px-4 py-3 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition">
                            Cancel
                        </button>
                        <button onClick={handleDelete} className="flex-1 px-4 py-3 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};