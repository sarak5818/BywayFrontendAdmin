import React, { useState } from "react";
import { FaFacebook, FaGoogle, FaMicrosoft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { authService } from "../../services/authService";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const loggedInUser = await authService.login(email, password);

            console.log('Logged in user:', loggedInUser);
            console.log('LocalStorage token:', localStorage.getItem('authToken'));
            console.log('LocalStorage user:', localStorage.getItem('user'));

            navigate('/dashboard');

        } catch (error) {
            console.error("Login failed:", error);
            setError(error.response?.data?.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };


    const handleSocialLogin = (provider) => {
        console.log(`Social login with: ${provider}`);
        alert(`${provider} login - This feature is coming soon!`);
    };

    return (
        <div className="flex flex-col min-h-screen">
            <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 py-2 px-6 flex items-center justify-between shadow-sm h-16">
                <div className="flex items-center space-x-3">
                    <img
                        src="/byway-logo.png"
                        alt="Byway Logo"
                        className="w-18 h-18 object-contain cursor-pointer"
                    />
                    <h1 className=""></h1>
                </div>

                <div className="flex-1 max-w-md mx-8">
                    <input
                        type="text"
                        placeholder="Search courses"
                        className="w-full border border-gray-300 rounded-md px-5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <button className="text-gray-700 font-medium hover:text-black transition cursor-pointer">
                    Courses
                </button>
            </header>

            <div className="pt-16"></div>

            <div className="flex flex-1">
                <div className="w-full md:w-1/2 flex flex-col justify-center items-center bg-white px-10 md:px-20">
                    <h1 className="text-3xl font-semibold mb-8">
                        Sign in to your account
                    </h1>

                    {error && (
                        <div className="w-full max-w-md mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-red-600 text-sm text-center">{error}</p>
                        </div>
                    )}

                    {/* <div className="w-full max-w-md mb-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-blue-600 text-sm text-center">
                            <strong>Demo Credentials:</strong><br />
                            Email: admin@byway.com<br />
                            Password: 123456
                        </p>
                    </div> */}

                    <form className="w-full max-w-md space-y-4" onSubmit={handleSubmit}>
                        <div className="mb-4 transition-all duration-300 hover:scale-105">
                            <label className="block text-sm font-medium mb-2 text-gray-700">Email</label>
                            <input
                                type="email"
                                placeholder="Username or Email ID"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm hover:shadow-md"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-4 transition-all duration-300 hover:scale-105">
                            <label className="block text-sm font-medium mb-2 text-gray-700">Password</label>
                            <input
                                type="password"
                                placeholder="Enter Password"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm hover:shadow-md"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-32 bg-black text-white py-2 rounded-md transition-all text-sm font-medium duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl cursor-pointer ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'
                                }`}
                        >
                            {loading ? 'Signing In...' : 'Sign In →'}
                        </button>

                        <div className="flex items-center my-6">
                            <hr className="flex-grow border-gray-300" />
                            <span className="mx-2 text-gray-400 text-sm">Sign in with</span>
                            <hr className="flex-grow border-gray-300" />
                        </div>

                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => handleSocialLogin('Facebook')}
                                className="flex-1 border border-gray-300 py-2 rounded-md flex items-center justify-center space-x-2 hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md cursor-pointer"
                            >
                                <FaFacebook className="text-blue-600 text-lg" />
                                <span className="text-sm">Facebook</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSocialLogin('Google')}
                                className="flex-1 border border-gray-300 py-2 rounded-md flex items-center justify-center space-x-2 hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md cursor-pointer"
                            >
                                <FaGoogle className="text-red-500 text-lg" />
                                <span className="text-sm">Google</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSocialLogin('Microsoft')}
                                className="flex-1 border border-gray-300 py-2 rounded-md flex items-center justify-center space-x-2 hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md cursor-pointer"
                            >
                                <FaMicrosoft className="text-yellow-500 text-lg" />
                                <span className="text-sm">Microsoft</span>
                            </button>
                        </div>
                    </form>

                    {/* <div className="w-full max-w-md mt-6 text-center">
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                            Forgot your password?
                        </a>
                    </div> */}
                </div>

                <div className="w-1/2 hidden md:block">
                    <img
                        src="/login.img.png"
                        alt="Login side"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </div>
    );
};

export default Login;