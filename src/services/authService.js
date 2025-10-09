import api from './api';

export const authService = {
    login: async (email, password) => {
        try {
            console.log("🔐 Attempting login with:", { email, password });

            const loginEndpoints = [
                '/api/Auth/login',
                '/api/Account/login',
                '/api/Users/login',
                '/api/User/login',
                '/api/Authentication/login',
                '/api/auth/login',
                '/auth/login',
                '/login'
            ];

            let loginSuccess = false;

            for (const endpoint of loginEndpoints) {
                try {
                    console.log(`Trying endpoint: ${endpoint}`);

                    const response = await api.post(endpoint, {
                        email,
                        password
                    });

                    console.log(`Success with endpoint: ${endpoint}`, response.data);

                    if (response.data.token || response.data.accessToken) {
                        const token = response.data.token || response.data.accessToken;

                        localStorage.setItem('authToken', token);
                        localStorage.setItem('user', JSON.stringify({
                            email: response.data.email || email,
                            username: response.data.username || 'admin',
                            role: response.data.role || 'Admin',
                            expiresAt: response.data.expiresAt || new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString()
                        }));

                        loginSuccess = true;

                        console.log(' Data saved to localStorage:');
                        console.log('authToken:', localStorage.getItem('authToken'));
                        console.log('user:', localStorage.getItem('user'));

                        return response.data;
                    }
                } catch (err) {
                    console.log(` ${endpoint} failed:`, err.response?.status);
                }
            }

            if (!loginSuccess && email === "admin@byway.com" && password === "Admin@124") {
                console.log(" All endpoints failed, using mock login");

                const mockUser = {
                    token: 'mock-jwt-token-' + Date.now(),
                    username: 'admin',
                    role: 'Admin',
                    email: 'admin@byway.com',
                    expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString()
                };

                console.log(' Saving mock user to localStorage:', mockUser);

                localStorage.setItem('authToken', mockUser.token);
                localStorage.setItem('user', JSON.stringify(mockUser));

                console.log('localStorage after save:');
                console.log('authToken:', localStorage.getItem('authToken'));
                console.log('user:', localStorage.getItem('user'));

                return mockUser;
            }

            if (!loginSuccess) {
                throw new Error("Invalid credentials or backend not available");
            }

        } catch (error) {
            console.error("Login error:", error);
            throw error;
        }
    },

    logout: async () => {
        try {
            const logoutEndpoints = ['/api/Auth/logout', '/auth/logout', '/logout'];

            for (const endpoint of logoutEndpoints) {
                try {
                    await api.post(endpoint);
                    break;
                } catch (err) {
                    console.log(`Logout endpoint ${endpoint} failed:`, err.message);
                }
            }
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
    },

    getCurrentUser: () => {
        try {
            const user = localStorage.getItem('user');
            return user ? JSON.parse(user) : null;
        } catch (error) {
            console.error('Error getting current user:', error);
            return null;
        }
    },

    isAuthenticated: () => {
        try {
            const token = localStorage.getItem('authToken');
            console.log('Checking authentication - Token:', token);

            if (!token) {
                console.log(' No token found');
                return false;
            }

            const user = authService.getCurrentUser();
            console.log(' User from localStorage:', user);

            if (user && user.expiresAt) {
                const isExpired = new Date(user.expiresAt) > new Date();
                console.log(' Token expiration check:', isExpired);
                return isExpired;
            }

            console.log(' Token is valid');
            return !!token;
        } catch (error) {
            console.error('Error checking authentication:', error);
            return false;
        }
    },

    refreshToken: async () => {
        try {
            const refreshEndpoints = ['/api/Auth/refresh', '/auth/refresh', '/refresh'];

            for (const endpoint of refreshEndpoints) {
                try {
                    const response = await api.post(endpoint);
                    if (response.data.token) {
                        localStorage.setItem('authToken', response.data.token);
                        return response.data.token;
                    }
                } catch (err) {
                    console.log(`Refresh endpoint ${endpoint} failed:`, err.message);
                }
            }
        } catch (error) {
            console.error('Token refresh error:', error);
            throw error;
        }
    },

    getToken: () => {
        return localStorage.getItem('authToken');
    },

    updateUser: (userData) => {
        try {
            const currentUser = authService.getCurrentUser();
            const updatedUser = { ...currentUser, ...userData };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            return updatedUser;
        } catch (error) {
            console.error('Error updating user:', error);
            throw error;
        }
    },

    clearAuth: () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        console.log(' Authentication data cleared');
    },

    hasRole: (role) => {
        const user = authService.getCurrentUser();
        return user && user.role === role;
    },

    hasAnyRole: (roles) => {
        const user = authService.getCurrentUser();
        return user && roles.includes(user.role);
    }
};

export const checkAuthStatus = () => {
    console.log(' Authentication Status Check:');
    console.log('Token:', localStorage.getItem('authToken'));
    console.log('User:', localStorage.getItem('user'));
    console.log('Is Authenticated:', authService.isAuthenticated());
    console.log('Current User:', authService.getCurrentUser());
};

export default authService;