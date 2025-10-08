import React, { useState, useEffect, useCallback, useMemo } from "react";
import { FaPlus, FaSpinner, FaSearch, FaEye, FaEdit, FaTrashAlt } from "react-icons/fa";
import { getAllCourses, deleteCourse, createCourse } from "../../services/CourseService";
import AddNewCourseModal from "./Modals/AddNewCourseModal";
import AddCourseContentModal from "./Modals/AddCourseContentModal";
import UpdateCourseModal from "./Modals/UpdateCourseModal";
import ViewCourseModal from "./Modals/ViewCourseModal";
import DeleteCourseModal from "./Modals/DeleteCourseModal";

const StarRating = ({ rate }) => {
    const numericRate = parseInt(rate, 10) || 0;
    return (
        <div className="flex items-center">
            {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={`text-sm ${i < numericRate ? "text-yellow-400" : "text-gray-300"}`}>★</span>
            ))}
        </div>
    );
};

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [category, setCategory] = useState("All Categories");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const [selectedCourse, setSelectedCourse] = useState(null);
    const [viewOpen, setViewOpen] = useState(false);
    const [isUpdateOpen, setIsUpdateOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);

    const [showAddModal, setShowAddModal] = useState(false);
    const [showAddContentModal, setShowAddContentModal] = useState(false);
    const [tempCourseData, setTempCourseData] = useState(null);

    const fetchCourses = useCallback(async () => {
        setLoading(true);
        try {
            const data = await getAllCourses();
            setCourses(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to fetch courses:", err);
            setCourses([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCourses();
    }, [fetchCourses]);

    const handleDelete = async (id) => {
        try {
            await deleteCourse(id);
            fetchCourses();
            setDeleteOpen(false);
        } catch (err) {
            console.error("Failed to delete course:", err);
        }
    };

    useEffect(() => setCurrentPage(1), [searchTerm, category]);

    const filteredCourses = useMemo(() => {
        return courses.filter(
            (c) =>
                c.title?.toLowerCase().includes(searchTerm.toLowerCase()) &&
                (category === "All Categories" || c.category === category)
        );
    }, [courses, searchTerm, category]);

    const totalPages = Math.max(1, Math.ceil(filteredCourses.length / itemsPerPage));
    const currentCourses = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        return filteredCourses.slice(start, start + itemsPerPage);
    }, [filteredCourses, currentPage]);

    useEffect(() => {
        if (currentPage > totalPages) setCurrentPage(totalPages);
    }, [totalPages, currentPage]);

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <h2 className="text-2xl font-semibold text-gray-800 mb-1">Courses</h2>
            <p className="text-sm text-gray-400 mb-6">Dashboard / Courses</p>

            <div className="bg-white shadow-md rounded-2xl p-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                    <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold text-gray-800">Courses</h3>
                        <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                            {courses.length}
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition"
                        >
                            <FaPlus size={14} /> Add Course
                        </button>

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-600 focus:outline-none"
                        >
                            <option>All Categories</option>
                            <option>UI/UX Design</option>
                            <option>Frontend</option>
                            <option>Backend</option>
                        </select>

                        <div className="relative w-full md:w-64">
                            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search for Courses"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-sm focus:ring-1 focus:ring-gray-300 focus:outline-none"
                            />
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-10 text-gray-500">
                        <FaSpinner className="animate-spin inline mr-2" /> Loading courses...
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {currentCourses.map((course) => (
                            <div key={course.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition p-3">
                                <div className="relative">
                                    <img
                                        src={`http://localhost:5294${course.thumbnail || course.thumbnailPath || course.image}`}
                                        alt={course.title}
                                        className="w-full h-40 object-cover rounded-xl"
                                    />
                                    <span className="absolute top-3 left-3 bg-blue-100 text-blue-600 text-xs font-medium px-3 py-1 rounded-full">
                                        {course.category || "Design"}
                                    </span>
                                </div>

                                <div className="mt-4">
                                    <h4 className="text-gray-900 font-semibold text-sm mb-1">{course.title}</h4>
                                    <p className="text-gray-500 text-xs mb-2">By {course.instructor || "Unknown"}</p>
                                    <StarRating rate={course.rate || 0} />
                                    <p className="text-xs text-gray-400 mt-1">
                                        {course.totalHours || "22"} Total Hours, {course.totalLectures || "155"} Lectures, {course.level || "Beginner"}
                                    </p>
                                    <p className="font-bold text-gray-900 mt-2">${Number(course.price || 0).toFixed(2)}</p>
                                </div>

                                <div className="flex items-center justify-between mt-4 text-gray-500">
                                    <button onClick={() => { setSelectedCourse(course); setViewOpen(true); }} className="hover:text-blue-600"><FaEye /></button>
                                    <button onClick={() => { setSelectedCourse(course); setIsUpdateOpen(true); }} className="hover:text-green-600"><FaEdit /></button>
                                    <button onClick={() => { setSelectedCourse(course); setDeleteOpen(true); }} className="hover:text-red-600"><FaTrashAlt /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="flex justify-center items-center mt-8 gap-2 flex-wrap">
                        {[...Array(totalPages)].map((_, i) => (
                            <button key={i} onClick={() => setCurrentPage(i + 1)} className={`w-9 h-9 flex items-center justify-center rounded-lg border text-sm transition ${currentPage === i + 1 ? "bg-black text-white border-black" : "border-gray-200 hover:bg-gray-100 text-gray-600"}`}>{i + 1}</button>
                        ))}
                    </div>
                )}
            </div>

            <AddNewCourseModal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                onNext={(courseDataStep1) => {
                    setTempCourseData(courseDataStep1);
                    setShowAddModal(false);
                    setShowAddContentModal(true);
                }}
            />

            <AddCourseContentModal
                isOpen={showAddContentModal && tempCourseData !== null}
                courseId={tempCourseData?.id}
                onCancel={() => { setShowAddContentModal(false); setTempCourseData(null); }}
                onBack={() => { setShowAddContentModal(false); setShowAddModal(true); }}
                onSubmit={async (contents) => {
                    try {
                        const formData = new FormData();

                        formData.append("Title", tempCourseData.title);
                        formData.append("Description", tempCourseData.description || "");
                        formData.append("Price", Number(tempCourseData.price));
                        formData.append("CategoryId", Number(tempCourseData.categoryId));
                        formData.append("InstructorId", Number(tempCourseData.instructorId));
                        formData.append("Level", tempCourseData.level);
                        formData.append("Hours", Number(tempCourseData.hours) || 0);
                        formData.append("Rate", Number(tempCourseData.rate) || 0);
                        formData.append("Certification", tempCourseData.certification || "");
                        formData.append("LectureNumber", Number(tempCourseData.lectureNumber) || 0);

                        if (tempCourseData.thumbnailFile) {
                            formData.append("ThumbnailFile", tempCourseData.thumbnailFile);
                        }

                        formData.append("Contents", JSON.stringify(contents));

                        console.log("🔄 Sending ALL fields to backend...");
                        await createCourse(formData, true);

                        fetchCourses();
                        setShowAddContentModal(false);
                        setTempCourseData(null);
                    } catch (err) {
                        console.error("Failed to add course:", err);
                        alert("Failed to create course. Please try again.");
                    }
                }}
            />

            {selectedCourse && <ViewCourseModal isOpen={viewOpen} onClose={() => setViewOpen(false)} course={selectedCourse} />}
            {selectedCourse && <UpdateCourseModal isOpen={isUpdateOpen} onClose={() => setIsUpdateOpen(false)} course={selectedCourse} onUpdate={fetchCourses} />}
            {selectedCourse && <DeleteCourseModal isOpen={deleteOpen} onClose={() => setDeleteOpen(false)} course={selectedCourse} onDelete={handleDelete} />}
        </div>
    );
};

export default Courses;
