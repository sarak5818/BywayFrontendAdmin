import api from './api';

export const instructorService = {
    getAllInstructors: async () => {
        try {
            const response = await api.get('/Instructors');
            return response.data;
        } catch (error) {
            console.error('Error fetching instructors:', error);
            throw error;
        }
    },

    getInstructorById: async (id) => {
        try {
            const response = await api.get(`/Instructors/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching instructor:', error);
            throw error;
        }
    },

    createInstructor: async (instructorData) => {
        try {
            const response = await api.post('/Instructors', instructorData);
            return response.data;
        } catch (error) {
            console.error('Error creating instructor:', error);
            throw error;
        }
    },

    updateInstructor: async (id, instructorData) => {
        try {
            const response = await api.put(`/Instructors/${id}`, {
                ...instructorData,
                id: id
            });
            return response.data;
        } catch (error) {
            console.error('Error updating instructor:', error);
            throw error;
        }
    },

    deleteInstructor: async (id) => {
        try {
            const response = await api.delete(`/Instructors/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error deleting instructor:', error);
            throw error;
        }
    },

    searchInstructors: async (searchTerm, jobTitle = "") => {
        try {
            const response = await api.get('/Instructors/search', {
                params: { searchTerm, jobTitle }
            });
            return response.data;
        } catch (error) {
            console.error('Error searching instructors:', error);
            throw error;
        }
    },

    getInstructorsPaged: async (pageNumber = 1, pageSize = 10) => {
        try {
            const response = await api.get('/Instructors/paged', {
                params: { pageNumber, pageSize }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching paged instructors:', error);
            throw error;
        }
    },

    getInstructorsCount: async () => {
        try {
            const response = await api.get('/Instructors/count');
            return response.data.count;
        } catch (error) {
            console.error('Error fetching instructors count:', error);
            throw error;
        }
    }
};
