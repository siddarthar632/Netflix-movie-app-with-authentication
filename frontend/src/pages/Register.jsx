import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register({ name: email.split('@')[0] || 'User', email, password });
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register');
        }
    };

    return (
        <div className="w-full h-screen relative font-poppins">
            <img
                className="absolute w-full h-full object-cover"
                src="https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg"
                alt="/"
            />
            {/* Dark Overlay with Blur */}
            <div className="bg-black/60 absolute top-0 left-0 w-full h-full"></div>

            {/* Centered Card - Production Grade */}
            <div className="absolute w-full h-full flex justify-center items-start md:items-center z-50 px-4 pt-20 md:pt-0">
                <div className="animate-fade-in max-w-[450px] w-full bg-black/85 text-white rounded-[4px] shadow-2xl p-[40px] sm:p-[60px] pb-[40px] md:pb-[100px]">
                    <h1 className="text-[32px] font-bold mb-[28px] text-white text-left">Sign Up</h1>

                    {error && <p className="p-3 bg-[#e50914] text-sm rounded text-white mb-4 text-center">{error}</p>}

                    <form onSubmit={handleSubmit} className="w-full flex flex-col">
                        <div className="mb-[16px]">
                            <input
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full h-[50px] px-5 bg-[#333] rounded-[4px] text-white outline-none focus:bg-[#454545] border-b-2 border-transparent focus:border-[#e50914] transition-all placeholder-[#8c8c8c]"
                                type="email"
                                placeholder="Email address"
                                autoComplete="email"
                            />
                        </div>

                        <div className="mb-[16px]">
                            <input
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full h-[50px] px-5 bg-[#333] rounded-[4px] text-white outline-none focus:bg-[#454545] border-b-2 border-transparent focus:border-[#e50914] transition-all placeholder-[#8c8c8c]"
                                type="password"
                                placeholder="Add a password"
                                autoComplete="new-password"
                            />
                        </div>

                        <button className="bg-[#e50914] w-full h-[48px] rounded-[4px] font-bold text-[16px] text-white mt-[24px] mb-[12px] hover:bg-[#f6121d] transition duration-200">
                            Sign Up
                        </button>
                    </form>

                    <div className="mt-[20px] text-left text-[#b3b3b3]">
                        <p className="text-[16px] mb-4">
                            Already have an account?{' '}
                            <Link to="/login" className="text-white underline hover:no-underline transition ml-1 font-medium bg-transparent">
                                Sign in now.
                            </Link>
                        </p>
                        <p className="text-[13px] leading-tight">
                            This page is protected by Google reCAPTCHA to ensure you're not a bot. <span className="text-[#0071eb] hover:underline cursor-pointer">Learn more.</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
