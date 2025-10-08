import api from "./api";

const configFormData = { headers: { "Content-Type": "multipart/form-data" } };

export const getAllCourses = async () => {
    try {
        const res = await api.get("/api/admin/Courses");
        const data = res.data;

        if (Array.isArray(data)) return data;
        if (Array.isArray(data.data)) return data.data;
        if (Array.isArray(data.result)) return data.result;

        return [];
    } catch (err) {
        console.error("Failed to fetch courses:", err);
        return [];
    }
};

export const createCourse = async (courseData, isFormData = false) => {
    try {
        const config = isFormData ? configFormData : {};
        const res = await api.post("/api/admin/Courses", courseData, config);
        return res.data;
    } catch (err) {
        console.error("Failed to create course:", err);
        throw err;
    }
};

export const uploadThumbnail = async (file) => {
    try {
        const formData = new FormData();
        formData.append("file", file);

        const res = await api.post("/api/admin/Courses/UploadThumbnail", formData, configFormData);
        return res.data.path;
    } catch (err) {
        console.error("Failed to upload thumbnail:", err);
        throw err;
    }
};

export const updateCourse = async (id, courseData, isFormData = false) => {
    try {
        const res = await api.put(
            `/api/admin/Courses/${id}`,
            courseData,
            isFormData ? configFormData : {}
        );
        return res.data;
    } catch (err) {
        console.error("Failed to update course:", err);
        throw err;
    }
};

export const deleteCourse = async (id) => {
    try {
        const res = await api.delete(`/api/admin/Courses/${id}`);
        return res.data;
    } catch (err) {
        console.error("Failed to delete course:", err);
        throw err;
    }
};
