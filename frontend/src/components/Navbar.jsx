import { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.log(error);
        }
    };

    // Hide buttons on login/signup pages if necessary, or show specific ones
    const isLoginPage = location.pathname === '/login';
    const isSignupPage = location.pathname === '/signup';

    const scrolled = true;

    return (
        <div className={`flex items-center justify-between p-6 z-[100] w-full fixed top-0 transition-colors duration-300 ${scrolled ? 'bg-transparent' : 'bg-transparent'}`}>
            <Link to="/">
                <img className="cursor-pointer object-contain" style={{ height: '45px' }} src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="NETFLIX" />
            </Link>

            {user?.email ? (
                <div>
                    <Link to='/account'>
                        <button className='text-white pr-4 font-semibold'>Account</button>
                    </Link>
                    <button onClick={handleLogout} className='bg-[#e50914] px-6 py-2 rounded cursor-pointer text-white font-semibold'>
                        Logout
                    </button>
                </div>
            ) : (
                <div className="flex items-center mr-8">
                    {/* Only show Sign In button on Sign Up page */}
                    {!isLoginPage && (
                        <Link to='/login'>
                            <button className='text-white bg-black px-4 py-1 rounded-[4px] cursor-pointer border border-black hover:border-transparent hover:bg-[#e50914] transition duration-200 font-semibold text-xs'>
                                Sign In
                            </button>
                        </Link>
                    )}

                    {/* Only show Sign Up button on Sign In page */}
                    {!isSignupPage && !isLoginPage && (
                        <Link to='/signup'>
                            <button className='bg-black px-4 py-1 rounded-[4px] cursor-pointer text-white ml-4 hover:bg-[#b20710] transition font-semibold text-xs'>
                                Sign Up
                            </button>
                        </Link>
                    )}
                </div>
            )}
        </div>
    );
};

export default Navbar;

