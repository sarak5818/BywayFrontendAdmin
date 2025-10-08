import axios from "axios";

export const dashboardService = {
    getDashboardStats: async () => {
        const token = localStorage.getItem("token");
        const response = await axios.get("https://localhost:7016/api/admin/dashboard/stats", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data.data;
    },
};
